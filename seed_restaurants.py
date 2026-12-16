import os
import boto3
from decimal import Decimal
from dotenv import load_dotenv

load_dotenv()
kwargs = {"region_name": os.getenv("AWS_REGION", "ap-south-1")}
if os.getenv("DYNAMODB_ENDPOINT"):
    kwargs["endpoint_url"] = os.getenv("DYNAMODB_ENDPOINT")
if os.getenv("AWS_ACCESS_KEY_ID") and os.getenv("AWS_SECRET_ACCESS_KEY"):
    kwargs["aws_access_key_id"] = os.getenv("AWS_ACCESS_KEY_ID")
    kwargs["aws_secret_access_key"] = os.getenv("AWS_SECRET_ACCESS_KEY")

table = boto3.resource("dynamodb", **kwargs).Table(os.getenv("RESTAURANTS_TABLE", "FeastFlowRestaurants"))

templates = {
    "Burgers": ("🍔", ["Classic Cheeseburger", "Smoky BBQ Burger", "Crispy Chicken Burger"]),
    "Pizza": ("🍕", ["Margherita Pizza", "Four Cheese Pizza", "Truffle Mushroom Pizza"]),
    "Sushi": ("🍣", ["California Roll", "Spicy Tuna Roll", "Tempura Roll"]),
    "Healthy": ("🥗", ["Mediterranean Salad", "Grilled Veg Bowl", "Kale Caesar Wrap"]),
    "Desserts": ("🍰", ["Molten Lava Cake", "Berry Cheesecake", "Tiramisu Cup"])
}
prefixes = ["Golden", "Urban", "Spice", "Velvet", "Crispy", "Sunset", "Royal", "Fresh", "Bistro", "Craft"]
suffixes = ["Kitchen", "Table", "Grill", "House", "Corner", "Hub", "Oven", "Garden", "Express", "Lounge"]

restaurants = [
    {"restaurant_id": "1", "name": "Ember & Oak", "cuisine": "Burgers", "rating": Decimal("4.9"), "time": "15-25 min", "emoji": "🍔",
     "menu": [{"id": "101", "name": "Truffle Smash Burger", "price": Decimal("14.50"), "emoji": "🍔"},
              {"id": "102", "name": "Crispy Rosemary Fries", "price": Decimal("6.00"), "emoji": "🍟"}]},
    {"restaurant_id": "2", "name": "Napoli Woodfire", "cuisine": "Pizza", "rating": Decimal("4.8"), "time": "20-30 min", "emoji": "🍕",
     "menu": [{"id": "201", "name": "Margherita DOP", "price": Decimal("16.00"), "emoji": "🍕"},
              {"id": "202", "name": "Spicy Diavola", "price": Decimal("18.50"), "emoji": "🌶️"}]},
    {"restaurant_id": "3", "name": "Kaze Sushi Bar", "cuisine": "Sushi", "rating": Decimal("4.9"), "time": "25-35 min", "emoji": "🍣",
     "menu": [{"id": "301", "name": "Salmon Nigiri Set", "price": Decimal("19.00"), "emoji": "🍣"},
              {"id": "302", "name": "Dragon Roll", "price": Decimal("15.50"), "emoji": "🐉"}]},
    {"restaurant_id": "4", "name": "Greenhouse Bowl", "cuisine": "Healthy", "rating": Decimal("4.7"), "time": "15-20 min", "emoji": "🥗",
     "menu": [{"id": "401", "name": "Avocado Quinoa Bowl", "price": Decimal("13.50"), "emoji": "🥗"},
              {"id": "402", "name": "Matcha Chia Pudding", "price": Decimal("7.50"), "emoji": "🍵"}]}
]

for i in range(100):
    cuisine = list(templates)[i % len(templates)]
    emoji, names = templates[cuisine]
    name = f"{prefixes[i % 10]} {suffixes[(i // 10) % 10]} #{i + 1}"
    base_id = 5 + i
    min_time = 15 + (i % 4) * 5
    restaurants.append({
        "restaurant_id": str(base_id), "name": name, "cuisine": cuisine,
        "rating": Decimal(str(round(4.3 + (i % 7) * 0.1, 1))),
        "time": f"{min_time}-{min_time + 10} min", "emoji": emoji,
        "menu": [
            {"id": str(base_id * 100 + 1), "name": names[i % 3],
             "price": Decimal(str(round(9.5 + (i % 8) * 1.25, 2))), "emoji": emoji},
            {"id": str(base_id * 100 + 2), "name": names[(i + 1) % 3],
             "price": Decimal(str(round(7.5 + (i % 6) * 1.15, 2))), "emoji": emoji}
        ]
    })

with table.batch_writer() as batch:
    for restaurant in restaurants:
        batch.put_item(Item=restaurant)

print(f"Uploaded {len(restaurants)} sample restaurants with {sum(len(r['menu']) for r in restaurants)} menu items.")
print("These are generated demo records, not verified real restaurants or live menus.")
