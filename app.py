import os
import uuid
from datetime import datetime, timezone
from decimal import Decimal

import boto3
from botocore.exceptions import ClientError
from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_jwt_extended import (
    JWTManager, create_access_token, jwt_required, get_jwt_identity
)
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", "CHANGE_THIS_SECRET_BEFORE_DEPLOYMENT")
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = int(os.getenv("JWT_ACCESS_TOKEN_MINUTES", "60")) * 60
CORS(app)
JWTManager(app)

AWS_REGION = os.getenv("AWS_REGION", "ap-south-1")
DYNAMODB_ENDPOINT = os.getenv("DYNAMODB_ENDPOINT") or None

boto_args = {"region_name": AWS_REGION}
if os.getenv("AWS_ACCESS_KEY_ID") and os.getenv("AWS_SECRET_ACCESS_KEY"):
    boto_args["aws_access_key_id"] = os.getenv("AWS_ACCESS_KEY_ID")
    boto_args["aws_secret_access_key"] = os.getenv("AWS_SECRET_ACCESS_KEY")
if DYNAMODB_ENDPOINT:
    boto_args["endpoint_url"] = DYNAMODB_ENDPOINT

dynamodb = boto3.resource("dynamodb", **boto_args)
USERS_TABLE = dynamodb.Table(os.getenv("USERS_TABLE", "FeastFlowUsers"))
RESTAURANTS_TABLE = dynamodb.Table(os.getenv("RESTAURANTS_TABLE", "FeastFlowRestaurants"))
ORDERS_TABLE = dynamodb.Table(os.getenv("ORDERS_TABLE", "FeastFlowOrders"))


def to_json(value):
    """Convert DynamoDB Decimal values into JSON-compatible numbers."""
    if isinstance(value, list):
        return [to_json(v) for v in value]
    if isinstance(value, dict):
        return {k: to_json(v) for k, v in value.items()}
    if isinstance(value, Decimal):
        return int(value) if value % 1 == 0 else float(value)
    return value


def error(message, status=400):
    return jsonify({"success": False, "message": message}), status


def now_iso():
    return datetime.now(timezone.utc).isoformat()


@app.get("/")
def index():
    return jsonify({
        "name": "Feast Flow API",
        "status": "running",
        "version": "1.0.0",
        "endpoints": ["/api/health", "/api/auth/register", "/api/auth/login",
                      "/api/restaurants", "/api/orders", "/api/profile"]
    })


@app.get("/api/health")
def health():
    try:
        # A lightweight request confirms that the configured tables can be accessed.
        USERS_TABLE.load()
        return jsonify({"success": True, "message": "API and DynamoDB connection are ready."})
    except ClientError as exc:
        return error(f"DynamoDB is not ready: {exc.response['Error'].get('Message', 'Unknown error')}", 503)


@app.post("/api/auth/register")
def register():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    identifier = str(data.get("email_or_phone", "")).strip().lower()
    password = str(data.get("password", ""))

    if not name or not identifier or len(password) < 8:
        return error("Name, email/phone and a password of at least 8 characters are required.")
    if "@" not in identifier and not identifier.isdigit():
        return error("Enter a valid email address or phone number.")
    if identifier.isdigit() and len(identifier) != 10:
        return error("Phone number must contain exactly 10 digits.")

    user = {
        "email_or_phone": identifier,
        "user_id": str(uuid.uuid4()),
        "name": name,
        "password_hash": generate_password_hash(password),
        "role": "Customer",
        "address": "",
        "created_at": now_iso()
    }
    try:
        USERS_TABLE.put_item(
            Item=user,
            ConditionExpression="attribute_not_exists(email_or_phone)"
        )
        token = create_access_token(identity=user["user_id"])
        return jsonify({
            "success": True,
            "message": "Account created.",
            "access_token": token,
            "user": public_user(user)
        }), 201
    except dynamodb.meta.client.exceptions.ConditionalCheckFailedException:
        return error("An account with that email or phone already exists.", 409)
    except ClientError as exc:
        return error(exc.response["Error"].get("Message", "Could not create account."), 500)


def public_user(user):
    return {
        "user_id": user["user_id"],
        "name": user.get("name", ""),
        "email_or_phone": user["email_or_phone"],
        "role": user.get("role", "Customer"),
        "address": user.get("address", "")
    }


@app.post("/api/auth/login")
def login():
    data = request.get_json(silent=True) or {}
    identifier = str(data.get("email_or_phone", "")).strip().lower()
    password = str(data.get("password", ""))
    if not identifier or not password:
        return error("Email/phone and password are required.")

    result = USERS_TABLE.get_item(Key={"email_or_phone": identifier})
    user = result.get("Item")
    if not user or not check_password_hash(user["password_hash"], password):
        return error("Invalid email/phone or password.", 401)

    token = create_access_token(identity=user["user_id"])
    return jsonify({"success": True, "access_token": token, "user": public_user(user)})


@app.get("/api/restaurants")
def get_restaurants():
    cuisine = request.args.get("cuisine")
    query = request.args.get("q", "").strip().lower()
    try:
        result = RESTAURANTS_TABLE.scan()
        items = result.get("Items", [])
        while result.get("LastEvaluatedKey"):
            result = RESTAURANTS_TABLE.scan(ExclusiveStartKey=result["LastEvaluatedKey"])
            items.extend(result.get("Items", []))
        if cuisine and cuisine.lower() != "all":
            items = [r for r in items if r.get("cuisine", "").lower() == cuisine.lower()]
        if query:
            items = [r for r in items if query in r.get("name", "").lower()
                     or query in r.get("cuisine", "").lower()]
        items.sort(key=lambda r: int(r.get("restaurant_id", 0)))
        return jsonify({"success": True, "count": len(items), "restaurants": to_json(items)})
    except ClientError as exc:
        return error(exc.response["Error"].get("Message", "Could not load restaurants."), 500)


@app.get("/api/restaurants/<restaurant_id>")
def get_restaurant(restaurant_id):
    result = RESTAURANTS_TABLE.get_item(Key={"restaurant_id": str(restaurant_id)})
    restaurant = result.get("Item")
    if not restaurant:
        return error("Restaurant not found.", 404)
    return jsonify({"success": True, "restaurant": to_json(restaurant)})


@app.post("/api/orders")
@jwt_required()
def create_order():
    data = request.get_json(silent=True) or {}
    items = data.get("items")
    if not isinstance(items, list) or not items:
        return error("Your order must contain at least one item.")

    try:
        clean_items = []
        subtotal = Decimal("0")
        for item in items:
            name = str(item.get("name", "")).strip()
            quantity = int(item.get("quantity", item.get("qty", 1)))
            price = Decimal(str(item.get("price", "0")))
            if not name or quantity < 1 or price <= 0:
                return error("Each item needs a name, positive price and quantity.")
            clean_items.append({
                "item_id": str(item.get("item_id", item.get("id", ""))),
                "name": name,
                "price": price,
                "quantity": quantity
            })
            subtotal += price * quantity

        order_id = "FF-" + uuid.uuid4().hex[:8].upper()
        order = {
            "order_id": order_id,
            "user_id": get_jwt_identity(),
            "items": clean_items,
            "subtotal": subtotal,
            "total": subtotal,
            "status": "Order Confirmed",
            "payment_method": str(data.get("payment_method", "Cash on Delivery")),
            "delivery_address": str(data.get("delivery_address", "")),
            "cooking_request": str(data.get("cooking_request", "")),
            "created_at": now_iso()
        }
        ORDERS_TABLE.put_item(Item=order)
        return jsonify({"success": True, "message": "Order placed.", "order": to_json(order)}), 201
    except (ValueError, TypeError, ArithmeticError):
        return error("Invalid item price or quantity.")
    except ClientError as exc:
        return error(exc.response["Error"].get("Message", "Could not place order."), 500)


@app.get("/api/orders")
@jwt_required()
def get_orders():
    user_id = get_jwt_identity()
    try:
        result = ORDERS_TABLE.query(
            IndexName="UserOrdersIndex",
            KeyConditionExpression=boto3.dynamodb.conditions.Key("user_id").eq(user_id),
            ScanIndexForward=False
        )
        return jsonify({"success": True, "orders": to_json(result.get("Items", []))})
    except ClientError as exc:
        return error(exc.response["Error"].get("Message", "Could not load orders."), 500)


@app.get("/api/profile")
@jwt_required()
def get_profile():
    user_id = get_jwt_identity()
    result = USERS_TABLE.scan(
        FilterExpression=boto3.dynamodb.conditions.Attr("user_id").eq(user_id),
        Limit=1
    )
    items = result.get("Items", [])
    if not items:
        return error("User not found.", 404)
    return jsonify({"success": True, "user": public_user(items[0])})


@app.put("/api/profile")
@jwt_required()
def update_profile():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    address = str(data.get("address", "")).strip()
    user_id = get_jwt_identity()

    result = USERS_TABLE.scan(
        FilterExpression=boto3.dynamodb.conditions.Attr("user_id").eq(user_id),
        Limit=1
    )
    items = result.get("Items", [])
    if not items:
        return error("User not found.", 404)
    identifier = items[0]["email_or_phone"]
    USERS_TABLE.update_item(
        Key={"email_or_phone": identifier},
        UpdateExpression="SET #n = :n, address = :a",
        ExpressionAttributeNames={"#n": "name"},
        ExpressionAttributeValues={":n": name or items[0].get("name", ""), ":a": address}
    )
    updated = USERS_TABLE.get_item(Key={"email_or_phone": identifier})["Item"]
    return jsonify({"success": True, "user": public_user(updated)})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "5000")), debug=os.getenv("FLASK_DEBUG", "false").lower() == "true")
