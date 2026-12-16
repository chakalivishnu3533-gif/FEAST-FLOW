# Quick API testing

You can test these routes with Postman or Thunder Client in VS Code.

## Register
POST `http://127.0.0.1:5000/api/auth/register`

```json
{
  "name": "Test Customer",
  "email_or_phone": "test@example.com",
  "password": "testpass123"
}
```

Copy `access_token` from the response.

## Login
POST `http://127.0.0.1:5000/api/auth/login`

```json
{
  "email_or_phone": "test@example.com",
  "password": "testpass123"
}
```

## Restaurants
GET `http://127.0.0.1:5000/api/restaurants`

Optional filters:
- `?cuisine=Pizza`
- `?q=golden`

## Place an order
POST `http://127.0.0.1:5000/api/orders`

Header:
`Authorization: Bearer PASTE_ACCESS_TOKEN`

Body:

```json
{
  "items": [
    {"id": "101", "name": "Demo Burger", "price": 149, "qty": 1}
  ],
  "payment_method": "Cash on Delivery",
  "delivery_address": "Home address",
  "cooking_request": "No onion"
}
```

## View orders
GET `http://127.0.0.1:5000/api/orders`

Header:
`Authorization: Bearer PASTE_ACCESS_TOKEN`
