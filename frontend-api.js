/*
  Optional frontend API helper.
  Add this BEFORE app.js in your HTML:
  <script src="api.js"></script>
  <script src="app.js"></script>

  This helper does not automatically rewrite your existing app.js.
  Replace localStorage-only auth/order calls with these functions.
*/
const API_BASE_URL = "http://127.0.0.1:5000";

async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("feastflow_token");
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `Request failed: ${response.status}`);
  return data;
}

async function apiRegister(name, emailOrPhone, password) {
  const result = await apiRequest("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email_or_phone: emailOrPhone, password })
  });
  localStorage.setItem("feastflow_token", result.access_token);
  localStorage.setItem("feastflow_user", result.user.email_or_phone);
  localStorage.setItem("feastflow_name", result.user.name);
  return result.user;
}

async function apiLogin(emailOrPhone, password) {
  const result = await apiRequest("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email_or_phone: emailOrPhone, password })
  });
  localStorage.setItem("feastflow_token", result.access_token);
  localStorage.setItem("feastflow_user", result.user.email_or_phone);
  localStorage.setItem("feastflow_name", result.user.name);
  return result.user;
}

async function apiGetRestaurants(cuisine = "All", search = "") {
  const params = new URLSearchParams();
  if (cuisine && cuisine !== "All") params.set("cuisine", cuisine);
  if (search) params.set("q", search);
  return apiRequest(`/api/restaurants?${params.toString()}`);
}

async function apiPlaceOrder(cart, paymentMethod, deliveryAddress, cookingRequest = "") {
  return apiRequest("/api/orders", {
    method: "POST",
    body: JSON.stringify({
      items: cart.map(item => ({
        item_id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.qty
      })),
      payment_method: paymentMethod,
      delivery_address: deliveryAddress,
      cooking_request: cookingRequest
    })
  });
}

async function apiGetOrders() {
  return apiRequest("/api/orders");
}

async function apiGetProfile() {
  return apiRequest("/api/profile");
}

async function apiUpdateProfile(name, address) {
  return apiRequest("/api/profile", {
    method: "PUT",
    body: JSON.stringify({ name, address })
  });
}
