# API Quick Examples

Quick copy-paste examples for testing all endpoints using cURL or Postman.

## Setup

```bash
BASE_URL=http://localhost:4000/api
TOKEN=<your_jwt_token_from_login>
```

---

## Authentication Endpoints

### Register User
```bash
curl -X POST $BASE_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123!",
    "phone": "+1234567890"
  }'
```

### Login
```bash
curl -X POST $BASE_URL/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
```

### Logout
```bash
curl -X POST $BASE_URL/auth/logout \
  -H "Authorization: Bearer $TOKEN"
```

### Refresh Token
```bash
curl -X POST $BASE_URL/auth/refresh-token \
  -H "Authorization: Bearer $TOKEN"
```

---

## Food Endpoints

### Get All Foods
```bash
curl "$BASE_URL/food/all?page=1&limit=10&sort=rating"
```

### Search Foods
```bash
curl "$BASE_URL/food/search?q=pizza&category=pizza&priceRange=10-20"
```

### Get Food by ID
```bash
curl "$BASE_URL/food/507f1f77bcf86cd799439011"
```

### Get Categories
```bash
curl "$BASE_URL/food/categories"
```

### Get Trending Foods
```bash
curl "$BASE_URL/food/trending"
```

### Get Top Rated Foods
```bash
curl "$BASE_URL/food/top-rated?limit=10"
```

### Get Foods by Category
```bash
curl "$BASE_URL/food/category/pizza"
```

### Create Food (Admin)
```bash
curl -X POST $BASE_URL/food/create \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Margherita Pizza",
    "price": 12.99,
    "category": "pizza",
    "description": "Classic pizza with basil",
    "image": "https://example.com/image.jpg",
    "isAvailable": true
  }'
```

### Update Food (Admin)
```bash
curl -X PUT $BASE_URL/food/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "price": 14.99,
    "description": "Updated description"
  }'
```

### Delete Food (Admin)
```bash
curl -X DELETE $BASE_URL/food/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN"
```

---

## Cart Endpoints

### Get Cart
```bash
curl "$BASE_URL/cart/" \
  -H "Authorization: Bearer $TOKEN"
```

### Add to Cart
```bash
curl -X POST $BASE_URL/cart/add \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "foodId": "507f1f77bcf86cd799439011",
    "quantity": 2
  }'
```

### Update Cart Quantity
```bash
curl -X PUT $BASE_URL/cart/update/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": 3
  }'
```

### Remove from Cart
```bash
curl -X DELETE $BASE_URL/cart/remove/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer $TOKEN"
```

### Clear Cart
```bash
curl -X DELETE $BASE_URL/cart/clear \
  -H "Authorization: Bearer $TOKEN"
```

---

## Order Endpoints

### Create Order
```bash
curl -X POST $BASE_URL/orders/create \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "deliveryAddress": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001"
    },
    "paymentMethod": "card",
    "notes": "Extra napkins please"
  }'
```

### Get My Orders
```bash
curl "$BASE_URL/orders/my-orders?page=1&limit=10" \
  -H "Authorization: Bearer $TOKEN"
```

### Get Order Details
```bash
curl "$BASE_URL/orders/507f1f77bcf86cd799439013" \
  -H "Authorization: Bearer $TOKEN"
```

### Track Order
```bash
curl "$BASE_URL/orders/507f1f77bcf86cd799439013/track" \
  -H "Authorization: Bearer $TOKEN"
```

### Cancel Order
```bash
curl -X PUT $BASE_URL/orders/507f1f77bcf86cd799439013/cancel \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "reason": "Changed my mind"
  }'
```

### Get Order History
```bash
curl "$BASE_URL/orders/507f1f77bcf86cd799439013/history" \
  -H "Authorization: Bearer $TOKEN"
```

---

## Payment Endpoints

### Create Payment Intent
```bash
curl -X POST $BASE_URL/payment/create-intent \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "507f1f77bcf86cd799439013",
    "amount": 1299,
    "paymentMethod": "card"
  }'
```

### Confirm Payment
```bash
curl -X POST $BASE_URL/payment/confirm \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "paymentIntentId": "pi_1234567890",
    "orderId": "507f1f77bcf86cd799439013"
  }'
```

### Get Payment History
```bash
curl "$BASE_URL/payment/history" \
  -H "Authorization: Bearer $TOKEN"
```

### Process Refund
```bash
curl -X POST $BASE_URL/payment/refund \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "507f1f77bcf86cd799439013"
  }'
```

---

## User Endpoints

### Get Profile
```bash
curl "$BASE_URL/user/profile" \
  -H "Authorization: Bearer $TOKEN"
```

### Update Profile
```bash
curl -X PUT $BASE_URL/user/profile \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "phone": "+0987654321"
  }'
```

### Change Password
```bash
curl -X PUT $BASE_URL/user/change-password \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "currentPassword": "OldPass123!",
    "newPassword": "NewPass123!"
  }'
```

### Add Address
```bash
curl -X POST $BASE_URL/user/address \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA",
    "isDefault": true
  }'
```

### Get Addresses
```bash
curl "$BASE_URL/user/addresses" \
  -H "Authorization: Bearer $TOKEN"
```

### Delete Address
```bash
curl -X DELETE $BASE_URL/user/address/507f1f77bcf86cd799439015 \
  -H "Authorization: Bearer $TOKEN"
```

---

## Review Endpoints

### Add Review
```bash
curl -X POST $BASE_URL/reviews/add \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "foodId": "507f1f77bcf86cd799439011",
    "rating": 5,
    "comment": "Delicious pizza!"
  }'
```

### Get Food Reviews
```bash
curl "$BASE_URL/reviews/food/507f1f77bcf86cd799439011"
```

### Get Review Details
```bash
curl "$BASE_URL/reviews/507f1f77bcf86cd799439016"
```

### Update Review
```bash
curl -X PUT $BASE_URL/reviews/507f1f77bcf86cd799439016 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "rating": 4,
    "comment": "Updated comment"
  }'
```

### Delete Review
```bash
curl -X DELETE $BASE_URL/reviews/507f1f77bcf86cd799439016 \
  -H "Authorization: Bearer $TOKEN"
```

### Get User Reviews
```bash
curl "$BASE_URL/reviews/user/all" \
  -H "Authorization: Bearer $TOKEN"
```

---

## Promo Code Endpoints

### Validate Promo Code
```bash
curl -X POST $BASE_URL/promo/validate \
  -H "Content-Type: application/json" \
  -d '{
    "code": "SAVE20",
    "orderAmount": 75
  }'
```

### Get Available Promos
```bash
curl "$BASE_URL/promo/available"
```

### Create Promo (Admin)
```bash
curl -X POST $BASE_URL/promo/create \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "SAVE20",
    "discount": 20,
    "discountType": "percentage",
    "minOrderValue": 50,
    "maxUses": 100,
    "validFrom": "2024-01-01",
    "validTill": "2024-12-31"
  }'
```

### Get All Promos (Admin)
```bash
curl "$BASE_URL/promo/all" \
  -H "Authorization: Bearer $TOKEN"
```

---

## Contact Endpoints

### Submit Contact Form
```bash
curl -X POST $BASE_URL/contact/submit \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "+1234567890",
    "subject": "Complaint about order",
    "message": "The food arrived cold",
    "type": "complaint",
    "priority": "high"
  }'
```

### Get Contact Messages (Admin)
```bash
curl "$BASE_URL/contact/messages?status=new&page=1" \
  -H "Authorization: Bearer $TOKEN"
```

### Get Contact by ID (Admin)
```bash
curl "$BASE_URL/contact/507f1f77bcf86cd799439017" \
  -H "Authorization: Bearer $TOKEN"
```

### Reply to Contact (Admin)
```bash
curl -X PATCH $BASE_URL/contact/507f1f77bcf86cd799439017/reply \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "reply": "We apologize. Your refund has been processed."
  }'
```

### Update Contact Status (Admin)
```bash
curl -X PATCH $BASE_URL/contact/507f1f77bcf86cd799439017/status \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "resolved"
  }'
```

### Get Contact Stats (Admin)
```bash
curl "$BASE_URL/contact/stats" \
  -H "Authorization: Bearer $TOKEN"
```

---

## Home & Menu Endpoints

### Get Home Data
```bash
curl "$BASE_URL/home/"
```

### Get Menu
```bash
curl "$BASE_URL/home/menu?category=all&sort=rating&page=1&limit=10"
```

### Get Featured Items
```bash
curl "$BASE_URL/home/featured?limit=10"
```

### Get Special Offers
```bash
curl "$BASE_URL/home/offers"
```

### Get Categories Count
```bash
curl "$BASE_URL/home/categories/count"
```

### Get Statistics
```bash
curl "$BASE_URL/home/statistics"
```

### Get Search Suggestions
```bash
curl "$BASE_URL/home/search/suggestions?q=piz"
```

### Get Best Sellers
```bash
curl "$BASE_URL/home/bestsellers?limit=10"
```

---

## Mobile Endpoints

### Get Mobile App Data
```bash
curl "$BASE_URL/mobile/app-data"
```

### Get Mobile Menu
```bash
curl "$BASE_URL/mobile/menu?category=pizza&page=1&limit=8"
```

### Get Mobile Food Detail
```bash
curl "$BASE_URL/mobile/food/507f1f77bcf86cd799439011"
```

### Mobile Search
```bash
curl "$BASE_URL/mobile/search?q=pizza&limit=10"
```

### Get Mobile Cart
```bash
curl "$BASE_URL/mobile/cart" \
  -H "Authorization: Bearer $TOKEN"
```

### Mobile Quick Add to Cart
```bash
curl -X POST $BASE_URL/mobile/cart/quick-add \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "foodId": "507f1f77bcf86cd799439011",
    "quantity": 1
  }'
```

### Get Mobile Orders
```bash
curl "$BASE_URL/mobile/orders" \
  -H "Authorization: Bearer $TOKEN"
```

### Get Mobile Notifications
```bash
curl "$BASE_URL/mobile/notifications" \
  -H "Authorization: Bearer $TOKEN"
```

### Get App Settings
```bash
curl "$BASE_URL/mobile/settings"
```

### Send Mobile Feedback
```bash
curl -X POST $BASE_URL/mobile/feedback \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "rating": 4.5,
    "message": "Great app!",
    "appVersion": "1.0.0"
  }'
```

---

## Admin Endpoints

### Get Dashboard Stats
```bash
curl "$BASE_URL/admin/dashboard" \
  -H "Authorization: Bearer $TOKEN"
```

### Get All Orders (Admin)
```bash
curl "$BASE_URL/admin/orders?status=completed&page=1" \
  -H "Authorization: Bearer $TOKEN"
```

### Get User Analytics (Admin)
```bash
curl "$BASE_URL/admin/users/analytics" \
  -H "Authorization: Bearer $TOKEN"
```

### Get Food Analytics (Admin)
```bash
curl "$BASE_URL/admin/foods/analytics" \
  -H "Authorization: Bearer $TOKEN"
```

### Export Report (Admin)
```bash
curl "$BASE_URL/admin/export/report" \
  -H "Authorization: Bearer $TOKEN" \
  > report.csv
```

---

## Health Check

### Server Status
```bash
curl "$BASE_URL/health"
```

---

## Error Response Examples

### 400 Bad Request
```json
{
  "success": false,
  "message": "Invalid email format",
  "errorType": "ValidationError",
  "statusCode": 400
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Authorization token required",
  "errorType": "AuthenticationError",
  "statusCode": 401
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "You don't have permission to access this resource",
  "errorType": "AuthorizationError",
  "statusCode": 403
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Food not found",
  "errorType": "NotFoundError",
  "statusCode": 404
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Internal server error",
  "errorType": "ServerError",
  "statusCode": 500
}
```

---

## Tips

1. **Save token after login** - Use it in Authorization header for protected routes
2. **Replace IDs** - Use real IDs from your database or API responses
3. **Check Content-Type** - Set to `application/json` for POST/PUT/PATCH
4. **Handle pagination** - Most list endpoints support `page` and `limit` params
5. **Error handling** - Always check the `success` field first

---

**Last Updated**: 2024
**Total Examples**: 70+
**Status**: Ready for Testing ✅
