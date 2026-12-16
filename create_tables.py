import os
import boto3
from dotenv import load_dotenv
from botocore.exceptions import ClientError

load_dotenv()
region = os.getenv("AWS_REGION", "ap-south-1")
endpoint = os.getenv("DYNAMODB_ENDPOINT") or None
kwargs = {"region_name": region}
if endpoint:
    kwargs["endpoint_url"] = endpoint
if os.getenv("AWS_ACCESS_KEY_ID") and os.getenv("AWS_SECRET_ACCESS_KEY"):
    kwargs["aws_access_key_id"] = os.getenv("AWS_ACCESS_KEY_ID")
    kwargs["aws_secret_access_key"] = os.getenv("AWS_SECRET_ACCESS_KEY")

db = boto3.client("dynamodb", **kwargs)

tables = [
    {
        "TableName": os.getenv("USERS_TABLE", "FeastFlowUsers"),
        "KeySchema": [{"AttributeName": "email_or_phone", "KeyType": "HASH"}],
        "AttributeDefinitions": [{"AttributeName": "email_or_phone", "AttributeType": "S"}],
        "BillingMode": "PAY_PER_REQUEST"
    },
    {
        "TableName": os.getenv("RESTAURANTS_TABLE", "FeastFlowRestaurants"),
        "KeySchema": [{"AttributeName": "restaurant_id", "KeyType": "HASH"}],
        "AttributeDefinitions": [{"AttributeName": "restaurant_id", "AttributeType": "S"}],
        "BillingMode": "PAY_PER_REQUEST"
    },
    {
        "TableName": os.getenv("ORDERS_TABLE", "FeastFlowOrders"),
        "KeySchema": [{"AttributeName": "order_id", "KeyType": "HASH"}],
        "AttributeDefinitions": [
            {"AttributeName": "order_id", "AttributeType": "S"},
            {"AttributeName": "user_id", "AttributeType": "S"},
            {"AttributeName": "created_at", "AttributeType": "S"}
        ],
        "GlobalSecondaryIndexes": [{
            "IndexName": "UserOrdersIndex",
            "KeySchema": [
                {"AttributeName": "user_id", "KeyType": "HASH"},
                {"AttributeName": "created_at", "KeyType": "RANGE"}
            ],
            "Projection": {"ProjectionType": "ALL"}
        }],
        "BillingMode": "PAY_PER_REQUEST"
    }
]

existing = db.list_tables()["TableNames"]
for table in tables:
    if table["TableName"] in existing:
        print(f"Already exists: {table['TableName']}")
        continue
    try:
        db.create_table(**table)
        print(f"Creating: {table['TableName']}")
    except ClientError as e:
        print(f"Could not create {table['TableName']}: {e}")

print("Wait until all three tables show ACTIVE in the AWS DynamoDB console.")
