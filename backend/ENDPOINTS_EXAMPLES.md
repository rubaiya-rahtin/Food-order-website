# API Endpoints Examples

## Base URL
```
http://localhost:4000/api
```

---

## 🔐 Authentication Endpoints

### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

Response (201):
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "isAdmin": false,
    "createdAt": "2024-01-19T10:30:00Z"
  }
}
```

### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response (200):
{
  "success": true,
  "message": "Logged in successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "isAdmin": false
  }
}
```

### Get Current User
```http
GET /auth/me
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "isAdmin": false
  }
}
```

### Logout
```http
GET /auth/logout

Response (200):
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## 🍽️ Food Endpoints

### Get All Foods (with filters)
```http
GET /food?page=1&limit=10&category=Salad&minPrice=50&maxPrice=500&sortBy=price&order=asc

Response (200):
{
  "success": true,
  "count": 10,
  "total": 45,
  "page": 1,
  "pages": 5,
  "foods": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Caesar Salad",
      "description": "Fresh garden salad with Caesar dressing",
      "price": 150,
      "category": "Salad",
      "image": "https://...",
      "rating": 4.5,
      "reviews": 23,
      "isAvailable": true,
      "preparationTime": 15,
      "isVegan": false,
      "isGlutenFree": false,
      "calories": 250
    }
  ]
}
```

### Search Foods
```http
GET /food/search?query=pizza&limit=10

Response (200):
{
  "success": true,
  "count": 5,
  "foods": [...]
}
```

### Get Trending Foods
```http
GET /food/trending?limit=10

Response (200):
{
  "success": true,
  "count": 10,
  "foods": [...]
}
```

### Get Top Rated Foods
```http
GET /food/top-rated?limit=10

Response (200):
{
  "success": true,
  "count": 10,
  "foods": [...]
}
```

### Get Dietary Foods
```http
GET /food/dietary?isVegan=true&isGlutenFree=true&page=1&limit=10

Response (200):
{
  "success": true,
  "count": 8,
  "total": 8,
  "page": 1,
  "pages": 1,
  "foods": [...]
}
```

### Get Food Recommendations
```http
GET /food/recommendations?foodId=507f1f77bcf86cd799439011&limit=5

Response (200):
{
  "success": true,
  "count": 5,
  "recommendations": [...]
}
```

### Get Food By ID
```http
GET /food/507f1f77bcf86cd799439011

Response (200):
{
  "success": true,
  "food": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Caesar Salad",
    "description": "Fresh garden salad...",
    "price": 150,
    ...
  }
}
```

### Get Categories
```http
GET /food/categories

Response (200):
{
  "success": true,
  "categories": ["Salad", "Rolls", "Deserts", "Sandwich", "Cake", "Pure Veg", "Pasta", "Noodles"]
}
```

---

## 🛒 Cart Endpoints

### Get Cart
```http
GET /cart
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "cart": {
    "_id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "items": [
      {
        "foodId": {
          "_id": "507f1f77bcf86cd799439013",
          "name": "Pizza",
          "price": 200,
          "image": "..."
        },
        "quantity": 2
      }
    ],
    "totalPrice": 400
  }
}
```

### Add to Cart
```http
POST /cart/add
Authorization: Bearer {token}
Content-Type: application/json

{
  "foodId": "507f1f77bcf86cd799439011",
  "quantity": 2
}

Response (200):
{
  "success": true,
  "message": "Item added to cart successfully",
  "cart": {...}
}
```

### Remove from Cart
```http
POST /cart/remove
Authorization: Bearer {token}
Content-Type: application/json

{
  "foodId": "507f1f77bcf86cd799439011"
}

Response (200):
{
  "success": true,
  "message": "Item removed from cart successfully",
  "cart": {...}
}
```

### Update Cart Quantity
```http
PUT /cart/update
Authorization: Bearer {token}
Content-Type: application/json

{
  "foodId": "507f1f77bcf86cd799439011",
  "quantity": 5
}

Response (200):
{
  "success": true,
  "message": "Cart quantity updated successfully",
  "cart": {...}
}
```

### Clear Cart
```http
DELETE /cart/clear
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "message": "Cart cleared successfully",
  "cart": {
    "items": [],
    "totalPrice": 0
  }
}
```

---

## 📦 Order Endpoints

### Create Order
```http
POST /orders
Authorization: Bearer {token}
Content-Type: application/json

{
  "shippingAddress": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipcode": "10001",
    "country": "USA",
    "phone": "1234567890"
  },
  "paymentMethod": "stripe",
  "promoCode": "SAVE10"
}

Response (201):
{
  "success": true,
  "message": "Order created successfully",
  "order": {
    "_id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "items": [...],
    "totalAmount": 400,
    "deliveryFee": 50,
    "finalAmount": 450,
    "orderStatus": "pending",
    "paymentStatus": "pending"
  }
}
```

### Get My Orders
```http
GET /orders/my-orders
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "orders": [...]
}
```

### Get Order By ID
```http
GET /orders/507f1f77bcf86cd799439011
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "order": {...}
}
```

### Cancel Order
```http
PATCH /orders/507f1f77bcf86cd799439011/cancel
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "message": "Order cancelled successfully",
  "order": {...}
}
```

---

## 💳 Payment Endpoints

### Create Payment Intent
```http
POST /payment/create-intent
Authorization: Bearer {token}
Content-Type: application/json

{
  "amount": 450,
  "currency": "usd",
  "orderId": "507f1f77bcf86cd799439011"
}

Response (200):
{
  "success": true,
  "clientSecret": "pi_1234567890_secret_abcdef",
  "paymentIntentId": "pi_1234567890",
  "message": "Payment intent created successfully"
}
```

### Confirm Payment
```http
POST /payment/confirm
Authorization: Bearer {token}
Content-Type: application/json

{
  "paymentIntentId": "pi_1234567890",
  "orderId": "507f1f77bcf86cd799439011"
}

Response (200):
{
  "success": true,
  "order": {...},
  "message": "Payment confirmed and order created successfully"
}
```

### Get Payment History
```http
GET /payment/history
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "orders": [...]
}
```

### Process Refund
```http
POST /payment/refund
Authorization: Bearer {token}
Content-Type: application/json

{
  "orderId": "507f1f77bcf86cd799439011",
  "reason": "requested_by_customer"
}

Response (200):
{
  "success": true,
  "refund": {...},
  "message": "Refund processed successfully"
}
```

---

## ⭐ Review Endpoints

### Add Review
```http
POST /reviews
Authorization: Bearer {token}
Content-Type: application/json

{
  "foodId": "507f1f77bcf86cd799439011",
  "rating": 5,
  "comment": "Absolutely delicious! Fresh ingredients and great taste."
}

Response (201):
{
  "success": true,
  "review": {
    "_id": "507f1f77bcf86cd799439014",
    "foodId": "507f1f77bcf86cd799439011",
    "userId": {...},
    "rating": 5,
    "comment": "Absolutely delicious!",
    "isVerifiedPurchase": true,
    "createdAt": "2024-01-19T10:30:00Z"
  }
}
```

### Get Food Reviews
```http
GET /reviews/food/507f1f77bcf86cd799439011?page=1&limit=10&sortBy=createdAt

Response (200):
{
  "success": true,
  "reviews": [...],
  "pagination": {...}
}
```

### Update Review
```http
PUT /reviews/507f1f77bcf86cd799439014
Authorization: Bearer {token}
Content-Type: application/json

{
  "rating": 4,
  "comment": "Good but could be better"
}

Response (200):
{
  "success": true,
  "review": {...}
}
```

### Delete Review
```http
DELETE /reviews/507f1f77bcf86cd799439014
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "message": "Review deleted successfully"
}
```

### Mark Review as Helpful
```http
PATCH /reviews/507f1f77bcf86cd799439014/helpful
Authorization: Bearer {token}
Content-Type: application/json

{
  "helpful": true
}

Response (200):
{
  "success": true,
  "review": {...},
  "message": "Thank you for your feedback"
}
```

---

## 👤 User Endpoints

### Get Profile
```http
GET /user/profile
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "user": {...}
}
```

### Update Profile
```http
PUT /user/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "John Updated",
  "phone": "9876543210",
  "address": {
    "street": "456 Oak Ave",
    "city": "Boston",
    "state": "MA",
    "zipcode": "02101",
    "country": "USA"
  }
}

Response (200):
{
  "success": true,
  "user": {...}
}
```

### Change Password
```http
POST /user/change-password
Authorization: Bearer {token}
Content-Type: application/json

{
  "currentPassword": "oldPassword123",
  "newPassword": "newPassword456"
}

Response (200):
{
  "success": true,
  "message": "Password changed successfully"
}
```

---

## 📊 Admin Endpoints

### Get Dashboard Stats
```http
GET /admin/dashboard/stats
Authorization: Bearer {admin_token}

Response (200):
{
  "success": true,
  "stats": {
    "totalOrders": 156,
    "totalUsers": 89,
    "totalFoodItems": 45,
    "totalRevenue": 45680,
    "ordersByStatus": [
      {"_id": "delivered", "count": 145},
      {"_id": "pending", "count": 11}
    ],
    "topFoods": [...],
    "monthlyRevenue": [...]
  }
}
```

### Get Orders with Filters
```http
GET /admin/orders?status=delivered&paymentStatus=completed&page=1&limit=20

Response (200):
{
  "success": true,
  "orders": [...],
  "pagination": {...}
}
```

### Get User Analytics
```http
GET /admin/analytics/users

Response (200):
{
  "success": true,
  "analytics": {
    "totalUsers": 89,
    "newUsersThisMonth": 12,
    "usersByMonth": [...],
    "mostActiveUsers": [...]
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please provide all required fields",
  "error": "ValidationError"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route",
  "error": "JsonWebTokenError"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Admin access required"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Food item not found"
}
```

### 409 Conflict
```json
{
  "success": false,
  "message": "Email already exists"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## Notes
- Always include `Authorization: Bearer {token}` header for protected endpoints
- Use proper Content-Type headers (`application/json`)
- All timestamps are in ISO 8601 format
- Prices are in the base currency unit (usually cents or smallest unit)
