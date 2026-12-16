# Feast Flow — Flask + AWS DynamoDB Backend

This folder contains a starter backend for the Feast Flow HTML/CSS/JavaScript project.

## Included
- Flask REST API
- DynamoDB tables for users, restaurants and orders
- Password hashing (Werkzeug)
- JWT access tokens for protected endpoints
- Restaurant/menu seed script (104 generated demo restaurants, 208 menu items)
- Frontend API helper (`frontend-api.js`)

**Important:** The generated restaurants and menus are demo data. They are not verified real businesses, live menus, or real-time delivery information. The current map/rider animation in the frontend is also only a simulation.

## 1. Requirements
- Python 3.10+
- AWS account
- AWS IAM identity/role with DynamoDB permissions for the three tables
- VS Code

## 2. Open the backend folder in VS Code

Open this folder, then open the VS Code terminal.

Windows PowerShell:

```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

If PowerShell blocks activation, use:

```powershell
.venv\Scripts\activate.bat
```

## 3. Configure environment variables

Copy `.env.example` to `.env`. Set your AWS region and a strong random `JWT_SECRET_KEY`.

For AWS credentials, the recommended beginner-friendly option is configuring an AWS CLI profile rather than placing keys in source code:

```powershell
aws configure
```

Use an IAM user/role with only the DynamoDB permissions needed for these tables. Never upload `.env`, access keys, secret keys, or passwords to GitHub.

## 4. Create the DynamoDB tables

```powershell
python create_tables.py
```

Open AWS Console → DynamoDB → Tables and wait until these tables show **ACTIVE**:
- FeastFlowUsers
- FeastFlowRestaurants
- FeastFlowOrders

The Orders table includes a `UserOrdersIndex` global secondary index.

## 5. Add sample restaurant data

After the Restaurants table is ACTIVE:

```powershell
python seed_restaurants.py
```

This inserts 104 generated sample restaurants and 208 menu items. Running it again overwrites the same restaurant IDs with the sample data.

## 6. Start the Flask backend

```powershell
python app.py
```

Open `http://127.0.0.1:5000/api/health` in your browser. A successful response confirms the backend can access DynamoDB.

## 7. Connect the frontend

Copy `frontend-api.js` into the folder containing your `index.html`.

In `index.html`, load it before your existing app script:

```html
<script src="api.js"></script>
<script src="app.js"></script>
```

Rename `frontend-api.js` to `api.js` if you use that script tag.

The helper provides:
- `apiRegister(name, emailOrPhone, password)`
- `apiLogin(emailOrPhone, password)`
- `apiGetRestaurants(cuisine, search)`
- `apiPlaceOrder(cart, paymentMethod, deliveryAddress, cookingRequest)`
- `apiGetOrders()`
- `apiGetProfile()`
- `apiUpdateProfile(name, address)`

These functions are examples of how to call the backend. Your existing `app.js` still needs to be updated to call them instead of relying on localStorage-only registration, login, restaurant arrays and order arrays. Keep only the access token in localStorage for this demo; for a production app, use a more secure session strategy.

## API routes

| Method | Route | Login required |
|---|---|---|
| GET | `/api/health` | No |
| POST | `/api/auth/register` | No |
| POST | `/api/auth/login` | No |
| GET | `/api/restaurants` | No |
| GET | `/api/restaurants/<restaurant_id>` | No |
| POST | `/api/orders` | Yes |
| GET | `/api/orders` | Yes |
| GET | `/api/profile` | Yes |
| PUT | `/api/profile` | Yes |

Protected routes require this HTTP header:

```text
Authorization: Bearer YOUR_ACCESS_TOKEN
```

## Example registration request

```json
{
  "name": "Alex Rivera",
  "email_or_phone": "alex@example.com",
  "password": "choose-a-password"
}
```

## Example order request

```json
{
  "items": [
    {"item_id": "101", "name": "Demo Burger", "price": 149.0, "quantity": 2}
  ],
  "payment_method": "Cash on Delivery",
  "delivery_address": "Your delivery address",
  "cooking_request": "Less spicy"
}
```

## Notes before production
- Add server-side payment gateway integration before accepting real payments. This starter does not charge cards or process UPI.
- Never store card numbers, CVVs, UPI PINs or OTPs in DynamoDB.
- Add server-side price verification against the restaurant menu. Do not trust prices sent by a browser.
- Add input validation, rate limiting, logging, backups and monitoring.
- Do not claim live delivery tracking unless a delivery partner app/device supplies real location updates.
- Use HTTPS and a production WSGI server when deploying; do not run Flask's development server publicly.
- Restrict IAM permissions to the required tables and actions.
