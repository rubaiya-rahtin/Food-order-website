# Complete Backend API Documentation - Food Order Website

## Overview
This document provides a comprehensive guide to all backend API endpoints for the food ordering website. The API includes 70+ endpoints organized across 12 route modules.

---

## Table of Contents
1. [Base URL & Authentication](#base-url--authentication)
2. [Authentication Routes](#authentication-routes)
3. [Food Routes](#food-routes)
4. [Cart Routes](#cart-routes)
5. [Order Routes](#order-routes)
6. [Payment Routes](#payment-routes)
7. [User Routes](#user-routes)
8. [Review Routes](#review-routes)
9. [Admin Routes](#admin-routes)
10. [Promo Routes](#promo-routes)
11. [Contact Routes](#contact-routes)
12. [Home Routes](#home-routes)
13. [Mobile Routes](#mobile-routes)
14. [Error Handling](#error-handling)

---

## Base URL & Authentication

### Base URL
```
http://localhost:4000/api
```

### Authentication
- **Method**: JWT (JSON Web Token)
- **Header**: `Authorization: Bearer <token>`
- **Token Format**: JWT sent after login
- **Expiry**: 24 hours

### Health Check
```http
GET /health
```

---

## Authentication Routes
**Base Path**: `/api/auth`

### 1. Register User
```http
POST /register
```

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "phone": "+1234567890"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### 2. Login User
```http
POST /login
```

**Request:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### 3. Logout User
```http
POST /logout
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

### 4. Refresh Token
```http
POST /refresh-token
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

---

## Food Routes
**Base Path**: `/api/food`

### 1. Get All Foods
```http
GET /all?page=1&limit=10&category=pizza&sort=price
```

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `category`: Filter by category
- `sort`: Sort field (price, rating, popularity)

**Response:**
```json
{
  "success": true,
  "count": 10,
  "total": 45,
  "foods": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Margherita Pizza",
      "price": 12.99,
      "category": "pizza",
      "rating": 4.5,
      "image": "url",
      "description": "Classic pizza"
    }
  ]
}
```

### 2. Get Food by ID
```http
GET /:id
```

**Response:**
```json
{
  "success": true,
  "food": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Margherita Pizza",
    "price": 12.99,
    "description": "Classic pizza with fresh basil",
    "category": "pizza",
    "image": "url",
    "rating": 4.5,
    "reviews": 45,
    "isAvailable": true
  }
}
```

### 3. Get Foods by Category
```http
GET /category/:category
```

**Response:**
```json
{
  "success": true,
  "category": "pizza",
  "foods": [...]
}
```

### 4. Create Food (Admin)
```http
POST /create
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "name": "Pepperoni Pizza",
  "price": 14.99,
  "category": "pizza",
  "description": "Pizza with pepperoni",
  "image": "url",
  "isAvailable": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "Food created successfully",
  "food": { ... }
}
```

### 5. Update Food (Admin)
```http
PUT /:id
```
**Headers**: `Authorization: Bearer <token>`

**Request:** Same as create

**Response:**
```json
{
  "success": true,
  "message": "Food updated successfully",
  "food": { ... }
}
```

### 6. Delete Food (Admin)
```http
DELETE /:id
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "message": "Food deleted successfully"
}
```

### 7. Search Foods
```http
GET /search?q=pizza&category=all&priceRange=10-20
```

**Query Parameters:**
- `q`: Search query
- `category`: Filter by category
- `priceRange`: Min-Max price

**Response:**
```json
{
  "success": true,
  "count": 5,
  "foods": [...]
}
```

### 8. Get Trending Foods
```http
GET /trending
```

**Response:**
```json
{
  "success": true,
  "trending": [...]
}
```

### 9. Get Top Rated Foods
```http
GET /top-rated?limit=10
```

**Response:**
```json
{
  "success": true,
  "foods": [...]
}
```

### 10. Get Categories
```http
GET /categories
```

**Response:**
```json
{
  "success": true,
  "categories": ["pizza", "burgers", "sushi", "desserts"]
}
```

---

## Cart Routes
**Base Path**: `/api/cart`

### 1. Get Cart
```http
GET /
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "cart": {
    "userId": "507f1f77bcf86cd799439011",
    "items": [
      {
        "foodId": "507f1f77bcf86cd799439012",
        "quantity": 2,
        "price": 12.99
      }
    ],
    "totalPrice": 25.98,
    "discountApplied": 0
  }
}
```

### 2. Add to Cart
```http
POST /add
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "foodId": "507f1f77bcf86cd799439012",
  "quantity": 2
}
```

**Response:**
```json
{
  "success": true,
  "message": "Item added to cart",
  "cart": { ... }
}
```

### 3. Remove from Cart
```http
DELETE /remove/:foodId
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "message": "Item removed from cart"
}
```

### 4. Update Cart Quantity
```http
PUT /update/:foodId
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "quantity": 3
}
```

**Response:**
```json
{
  "success": true,
  "message": "Cart updated"
}
```

### 5. Clear Cart
```http
DELETE /clear
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "message": "Cart cleared"
}
```

---

## Order Routes
**Base Path**: `/api/orders`

### 1. Create Order
```http
POST /create
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "deliveryAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  },
  "paymentMethod": "card",
  "notes": "Extra napkins please"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Order created successfully",
  "order": {
    "_id": "507f1f77bcf86cd799439013",
    "userId": "507f1f77bcf86cd799439011",
    "items": [...],
    "totalAmount": 45.99,
    "orderStatus": "pending",
    "paymentStatus": "pending"
  }
}
```

### 2. Get User Orders
```http
GET /my-orders?page=1&limit=10
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "count": 5,
  "orders": [...]
}
```

### 3. Get Order by ID
```http
GET /:id
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "order": { ... }
}
```

### 4. Track Order
```http
GET /:id/track
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "tracking": {
    "orderId": "507f1f77bcf86cd799439013",
    "status": "delivered",
    "estimatedTime": "45 minutes",
    "currentLocation": "In transit"
  }
}
```

### 5. Cancel Order
```http
PUT /:id/cancel
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "reason": "Changed my mind"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Order cancelled successfully"
}
```

### 6. Get Order Status History
```http
GET /:id/history
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "history": [
    {
      "status": "pending",
      "timestamp": "2024-01-01T10:00:00Z"
    },
    {
      "status": "confirmed",
      "timestamp": "2024-01-01T10:05:00Z"
    }
  ]
}
```

---

## Payment Routes
**Base Path**: `/api/payment`

### 1. Create Payment Intent
```http
POST /create-intent
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "orderId": "507f1f77bcf86cd799439013",
  "amount": 4599,
  "paymentMethod": "card"
}
```

**Response:**
```json
{
  "success": true,
  "clientSecret": "pi_1234567890_secret",
  "paymentIntentId": "pi_1234567890"
}
```

### 2. Confirm Payment
```http
POST /confirm
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "paymentIntentId": "pi_1234567890",
  "orderId": "507f1f77bcf86cd799439013"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Payment confirmed",
  "order": { ... }
}
```

### 3. Get Payment History
```http
GET /history
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "payments": [...]
}
```

### 4. Process Refund
```http
POST /refund
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "orderId": "507f1f77bcf86cd799439013"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Refund processed"
}
```

---

## User Routes
**Base Path**: `/api/user`

### 1. Get User Profile
```http
GET /profile
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "avatar": "url",
    "addresses": []
  }
}
```

### 2. Update User Profile
```http
PUT /profile
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "name": "John Smith",
  "phone": "+0987654321",
  "avatar": "url"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated",
  "user": { ... }
}
```

### 3. Change Password
```http
PUT /change-password
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "currentPassword": "OldPass123!",
  "newPassword": "NewPass123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

### 4. Add Address
```http
POST /address
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "street": "123 Main St",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001",
  "country": "USA",
  "isDefault": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "Address added",
  "address": { ... }
}
```

### 5. Get Addresses
```http
GET /addresses
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "addresses": [...]
}
```

### 6. Delete Address
```http
DELETE /address/:id
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "message": "Address deleted"
}
```

---

## Review Routes
**Base Path**: `/api/reviews`

### 1. Add Review
```http
POST /add
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "foodId": "507f1f77bcf86cd799439012",
  "rating": 5,
  "comment": "Delicious pizza!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Review added",
  "review": { ... }
}
```

### 2. Get Food Reviews
```http
GET /food/:foodId
```

**Response:**
```json
{
  "success": true,
  "reviews": [...]
}
```

### 3. Get Review by ID
```http
GET /:id
```

**Response:**
```json
{
  "success": true,
  "review": { ... }
}
```

### 4. Update Review
```http
PUT /:id
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "rating": 4,
  "comment": "Updated comment"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Review updated",
  "review": { ... }
}
```

### 5. Delete Review
```http
DELETE /:id
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "message": "Review deleted"
}
```

### 6. Get User Reviews
```http
GET /user/all
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "reviews": [...]
}
```

---

## Admin Routes
**Base Path**: `/api/admin`

### 1. Get Dashboard Stats
```http
GET /dashboard
```
**Headers**: `Authorization: Bearer <admin-token>`

**Response:**
```json
{
  "success": true,
  "stats": {
    "totalOrders": 150,
    "totalRevenue": 5000,
    "totalUsers": 200,
    "totalFoods": 50
  }
}
```

### 2. Get Orders with Filters
```http
GET /orders?status=completed&page=1&limit=10
```
**Headers**: `Authorization: Bearer <admin-token>`

**Response:**
```json
{
  "success": true,
  "orders": [...]
}
```

### 3. Get User Analytics
```http
GET /users/analytics
```
**Headers**: `Authorization: Bearer <admin-token>`

**Response:**
```json
{
  "success": true,
  "analytics": { ... }
}
```

### 4. Get Food Analytics
```http
GET /foods/analytics
```
**Headers**: `Authorization: Bearer <admin-token>`

**Response:**
```json
{
  "success": true,
  "analytics": { ... }
}
```

### 5. Export Report
```http
GET /export/report
```
**Headers**: `Authorization: Bearer <admin-token>`

**Response:** CSV file download

---

## Promo Routes
**Base Path**: `/api/promo`

### 1. Create Promo Code
```http
POST /create
```
**Headers**: `Authorization: Bearer <admin-token>`

**Request:**
```json
{
  "code": "SAVE20",
  "discount": 20,
  "discountType": "percentage",
  "minOrderValue": 50,
  "maxUses": 100,
  "validFrom": "2024-01-01",
  "validTill": "2024-12-31"
}
```

**Response:**
```json
{
  "success": true,
  "promoCode": { ... }
}
```

### 2. Get All Promo Codes
```http
GET /all
```
**Headers**: `Authorization: Bearer <admin-token>`

**Response:**
```json
{
  "success": true,
  "promoCodes": [...]
}
```

### 3. Validate Promo Code
```http
POST /validate
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "code": "SAVE20",
  "orderAmount": 75
}
```

**Response:**
```json
{
  "success": true,
  "discount": 15,
  "finalAmount": 60
}
```

### 4. Get Available Promo Codes
```http
GET /available
```

**Response:**
```json
{
  "success": true,
  "promoCodes": [...]
}
```

---

## Contact Routes
**Base Path**: `/api/contact`

### 1. Submit Contact Form
```http
POST /submit
```

**Request:**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+1234567890",
  "subject": "Complaint about order",
  "message": "The food arrived cold",
  "type": "complaint",
  "priority": "high"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Contact message submitted successfully",
  "contactId": "507f1f77bcf86cd799439014"
}
```

### 2. Get Contact Messages (Admin)
```http
GET /messages?status=new&page=1&limit=10
```
**Headers**: `Authorization: Bearer <admin-token>`

**Response:**
```json
{
  "success": true,
  "messages": [...]
}
```

### 3. Get Contact by ID
```http
GET /:id
```
**Headers**: `Authorization: Bearer <admin-token>`

**Response:**
```json
{
  "success": true,
  "contact": { ... }
}
```

### 4. Reply to Contact
```http
PATCH /:id/reply
```
**Headers**: `Authorization: Bearer <admin-token>`

**Request:**
```json
{
  "reply": "We're sorry to hear that. Here's your refund."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Reply sent successfully"
}
```

### 5. Update Contact Status
```http
PATCH /:id/status
```
**Headers**: `Authorization: Bearer <admin-token>`

**Request:**
```json
{
  "status": "resolved"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Status updated"
}
```

### 6. Get Contact Stats
```http
GET /stats
```
**Headers**: `Authorization: Bearer <admin-token>`

**Response:**
```json
{
  "success": true,
  "stats": {
    "totalContacts": 50,
    "newMessages": 10,
    "resolved": 35
  }
}
```

---

## Home Routes
**Base Path**: `/api/home`

### 1. Get Home Page Data
```http
GET /
```

**Response:**
```json
{
  "success": true,
  "featured": [...],
  "trending": [...],
  "topRated": [...],
  "categories": [...]
}
```

### 2. Get Menu Data
```http
GET /menu?category=pizza&sort=rating&page=1&limit=10
```

**Response:**
```json
{
  "success": true,
  "foods": [...]
}
```

### 3. Get Featured Items
```http
GET /featured?limit=10
```

**Response:**
```json
{
  "success": true,
  "featured": [...]
}
```

### 4. Get Special Offers
```http
GET /offers
```

**Response:**
```json
{
  "success": true,
  "offers": [...]
}
```

### 5. Get Categories Count
```http
GET /categories/count
```

**Response:**
```json
{
  "success": true,
  "categories": [...]
}
```

### 6. Get Statistics
```http
GET /statistics
```

**Response:**
```json
{
  "success": true,
  "stats": {
    "totalFoods": 50,
    "totalOrders": 150,
    "totalUsers": 200
  }
}
```

### 7. Get Search Suggestions
```http
GET /search/suggestions?q=piz
```

**Response:**
```json
{
  "success": true,
  "suggestions": ["pizza", "pizza slice"]
}
```

### 8. Get Best Sellers
```http
GET /bestsellers?limit=10
```

**Response:**
```json
{
  "success": true,
  "items": [...]
}
```

---

## Mobile Routes
**Base Path**: `/api/mobile`

### 1. Get Mobile App Data
```http
GET /app-data
```

**Response:**
```json
{
  "success": true,
  "mobile": {
    "categories": [...],
    "featured": [...],
    "trending": [...],
    "totalOrders": 150
  }
}
```

### 2. Get Mobile Menu
```http
GET /menu?category=pizza&page=1&limit=8
```

**Response:**
```json
{
  "success": true,
  "foods": [...],
  "hasMore": true
}
```

### 3. Get Mobile Food Detail
```http
GET /food/:id
```

**Response:**
```json
{
  "success": true,
  "food": { ... }
}
```

### 4. Mobile Search
```http
GET /search?q=pizza&limit=10
```

**Response:**
```json
{
  "success": true,
  "results": [...]
}
```

### 5. Get Mobile Cart
```http
GET /cart
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "cart": {
    "items": [...],
    "totalPrice": 45.99
  }
}
```

### 6. Mobile Quick Add to Cart
```http
POST /cart/quick-add
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "foodId": "507f1f77bcf86cd799439012",
  "quantity": 1
}
```

**Response:**
```json
{
  "success": true,
  "message": "Item added to cart",
  "cart": { ... }
}
```

### 7. Mobile Orders
```http
GET /orders
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "orders": [...]
}
```

### 8. Get Mobile Notifications
```http
GET /notifications
```
**Headers**: `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "notifications": [...]
}
```

### 9. Get App Settings
```http
GET /settings
```

**Response:**
```json
{
  "success": true,
  "settings": {
    "appVersion": "1.0.0",
    "supportedPaymentMethods": ["card", "cash"],
    "deliveryFee": 2
  }
}
```

### 10. Send Mobile App Feedback
```http
POST /feedback
```
**Headers**: `Authorization: Bearer <token>`

**Request:**
```json
{
  "rating": 4.5,
  "message": "Great app!",
  "appVersion": "1.0.0"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you for your feedback!"
}
```

---

## Error Handling

### Standard Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errorType": "ValidationError",
  "statusCode": 400
}
```

### Common HTTP Status Codes
- **200**: OK - Request successful
- **201**: Created - Resource created successfully
- **400**: Bad Request - Invalid input
- **401**: Unauthorized - Missing or invalid token
- **403**: Forbidden - Insufficient permissions
- **404**: Not Found - Resource not found
- **409**: Conflict - Duplicate entry
- **500**: Server Error - Internal error

### Error Types
- `ValidationError`: Input validation failed
- `AuthenticationError`: Auth token invalid
- `AuthorizationError`: User lacks permissions
- `NotFoundError`: Resource doesn't exist
- `ConflictError`: Duplicate or conflicting data
- `ServerError`: Internal server error

---

## Rate Limiting

The API implements rate limiting to prevent abuse:
- **Limit**: 100 requests per 15 minutes per IP
- **Headers**: `X-RateLimit-Limit`, `X-RateLimit-Remaining`

---

## Pagination

Most list endpoints support pagination:

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10, max: 100)

**Response:**
```json
{
  "success": true,
  "count": 10,
  "total": 45,
  "page": 1,
  "pages": 5,
  "data": [...]
}
```

---

## Tips for Frontend Integration

1. **Always include the Authorization header** for protected endpoints
2. **Handle error responses** with proper user feedback
3. **Implement retry logic** for failed requests
4. **Cache responses** where appropriate (home data, categories)
5. **Use pagination** for list endpoints to improve performance
6. **Validate user input** before sending to API
7. **Handle JWT token expiry** and refresh when needed

---

**Last Updated**: 2024
**API Version**: 1.0
**Maintained by**: Development Team
