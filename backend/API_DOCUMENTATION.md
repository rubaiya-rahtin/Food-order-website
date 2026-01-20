# FoodHub Backend API Documentation

## Overview
FoodHub is a complete food ordering backend API built with Express.js and MongoDB. It provides comprehensive functionality for user authentication, food menu management, shopping cart operations, order processing, payments, and admin dashboard.

## Technology Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Payment**: Stripe Integration
- **Validation**: express-validator
- **Development**: Nodemon

## Project Structure
```
backend/
├── config/
│   └── database.js          # MongoDB connection configuration
├── controllers/             # Business logic for each route
│   ├── authController.js
│   ├── foodController.js
│   ├── cartController.js
│   ├── orderController.js
│   ├── paymentController.js
│   ├── reviewController.js
│   ├── userController.js
│   └── adminController.js
├── middleware/
│   ├── auth.js              # JWT authentication & authorization
│   └── errorHandler.js      # Global error handling
├── models/                  # Database schemas
│   ├── User.js
│   ├── Food.js
│   ├── Order.js
│   ├── Cart.js
│   └── Review.js
├── routes/                  # API endpoints
│   ├── auth.js
│   ├── food.js
│   ├── cart.js
│   ├── order.js
│   ├── payment.js
│   ├── review.js
│   ├── user.js
│   └── admin.js
├── utils/
│   ├── validators.js        # Input validation functions
│   └── responses.js         # Response helper functions
├── server.js                # Main server file
└── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Steps
1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=4000
   MONGODB_URI=mongodb://localhost:27017/foodhub
   JWT_SECRET=your_jwt_secret_key_here_change_in_production
   JWT_EXPIRE=7d
   CORS_ORIGIN=http://localhost:5173
   NODE_ENV=development
   
   # Stripe Payment
   STRIPE_SECRET_KEY=sk_test_your_stripe_key_here
   STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key_here
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
   
   # Admin
   ADMIN_EMAIL=admin@foodhub.com
   ADMIN_PASSWORD=admin123
   ```

3. **Start the server**
   ```bash
   # Development mode (with auto-reload)
   npm run dev
   
   # Production mode
   npm start
   ```

4. **Server will run on**
   ```
   http://localhost:4000
   ```

## API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `GET /logout` - Logout user
- `GET /me` - Get current user (protected)

### Food Routes (`/api/food`)
- `GET /` - Get all foods with filters & pagination
- `GET /search` - Search foods by name/description
- `GET /trending` - Get trending foods
- `GET /top-rated` - Get top-rated foods
- `GET /dietary` - Get foods by dietary preferences
- `GET /recommendations` - Get food recommendations
- `GET /price-range` - Get foods by price range
- `GET /quick-items` - Get quick preparation items
- `GET /categories` - Get all food categories
- `GET /category/:category` - Get foods by category
- `GET /:id` - Get food by ID
- `POST /` - Create food (admin only)
- `PUT /:id` - Update food (admin only)
- `DELETE /:id` - Delete food (admin only)

### Cart Routes (`/api/cart`)
- `GET /` - Get user's cart (protected)
- `POST /add` - Add item to cart (protected)
- `POST /remove` - Remove item from cart (protected)
- `PUT /update` - Update item quantity (protected)
- `DELETE /clear` - Clear entire cart (protected)

### Order Routes (`/api/orders`)
- `POST /` - Create new order (protected)
- `GET /my-orders` - Get user's orders (protected)
- `GET /:id` - Get order by ID (protected)
- `PATCH /:id/cancel` - Cancel order (protected)
- `GET /` - Get all orders (admin only)
- `PATCH /:id/status` - Update order status (admin only)

### Payment Routes (`/api/payment`)
- `POST /create-intent` - Create payment intent (protected)
- `POST /confirm` - Confirm payment (protected)
- `GET /history` - Get payment history (protected)
- `POST /refund` - Process refund (protected)
- `POST /webhook` - Stripe webhook handler

### Review Routes (`/api/reviews`)
- `POST /` - Add review (protected)
- `GET /food/:foodId` - Get food reviews
- `GET /:reviewId` - Get review by ID
- `PUT /:reviewId` - Update review (protected)
- `DELETE /:reviewId` - Delete review (protected)
- `PATCH /:reviewId/helpful` - Mark review as helpful (protected)
- `GET /user/my-reviews` - Get user's reviews (protected)

### User Routes (`/api/user`)
- `GET /profile` - Get user profile (protected)
- `PUT /profile` - Update profile (protected)
- `POST /change-password` - Change password (protected)
- `DELETE /account` - Delete account (protected)

### Admin Routes (`/api/admin`)
- `GET /dashboard/stats` - Dashboard statistics (admin only)
- `GET /orders` - Get orders with filters (admin only)
- `GET /analytics/users` - User analytics (admin only)
- `GET /analytics/foods` - Food analytics (admin only)
- `GET /export/report` - Export reports (admin only)

## Data Models

### User Schema
```javascript
{
  name: String (required),
  email: String (unique, required),
  password: String (hashed, required),
  phone: String,
  address: {
    street, city, state, zipcode, country
  },
  profileImage: String,
  isAdmin: Boolean (default: false),
  isEmailVerified: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

### Food Schema
```javascript
{
  name: String (required),
  description: String (required),
  price: Number (required),
  category: String (enum: ['Salad', 'Rolls', 'Deserts', ...]),
  image: String (required),
  rating: Number (default: 4.5),
  reviews: Number (default: 0),
  isAvailable: Boolean (default: true),
  preparationTime: Number (in minutes),
  isVegan: Boolean,
  isGlutenFree: Boolean,
  isSpicy: Boolean,
  calories: Number,
  createdAt: Date
}
```

### Order Schema
```javascript
{
  userId: ObjectId (ref: User),
  items: [{
    foodId, name, price, quantity, image
  }],
  totalAmount: Number,
  deliveryFee: Number,
  finalAmount: Number,
  shippingAddress: {...},
  paymentMethod: String (enum: ['card', 'cash', 'paypal', 'stripe']),
  paymentStatus: String (enum: ['pending', 'completed', 'failed']),
  orderStatus: String (enum: ['pending', 'confirmed', 'preparing', ...]),
  estimatedDeliveryTime: Number,
  stripePaymentId: String,
  promoCode: String,
  discount: Number,
  createdAt: Date
}
```

### Cart Schema
```javascript
{
  userId: ObjectId (unique, ref: User),
  items: [{
    foodId: ObjectId (ref: Food),
    quantity: Number
  }],
  totalPrice: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Review Schema
```javascript
{
  foodId: ObjectId (ref: Food),
  userId: ObjectId (ref: User),
  rating: Number (1-5, required),
  comment: String (required),
  helpful: Number (default: 0),
  unhelpful: Number (default: 0),
  isVerifiedPurchase: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Authentication

### JWT Token
- Tokens are generated on login/registration
- Include token in `Authorization: Bearer <token>` header
- Token expires in 7 days (configurable)

### Protected Routes
- Use `protect` middleware to require authentication
- Use `authorize('admin')` middleware to require admin role

## Query Parameters

### Pagination
```
?page=1&limit=10
```

### Sorting
```
?sortBy=price&order=asc
```

### Filtering (Food)
```
?category=Salad&minPrice=50&maxPrice=500&rating=4&isVegan=true&isAvailable=true
```

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {...}
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "error": "ErrorType" (development only)
}
```

### Paginated Response
```json
{
  "success": true,
  "message": "Data retrieved successfully",
  "data": [...],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 10,
    "pages": 10,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

## Error Handling

The API implements comprehensive error handling:
- **400 Bad Request** - Invalid input or missing required fields
- **401 Unauthorized** - Missing or invalid authentication
- **403 Forbidden** - Insufficient permissions
- **404 Not Found** - Resource not found
- **409 Conflict** - Duplicate entry (e.g., email already exists)
- **500 Internal Server Error** - Server error

## Security Features
- Password hashing with bcryptjs
- JWT authentication
- Authorization checks for admin routes
- Input validation and sanitization
- CORS configuration
- Rate limiting ready (can be added with express-rate-limit)

## Utilities

### Validators (`utils/validators.js`)
- Email, phone, password validation
- Price, quantity, rating validation
- Pagination and sorting validation
- Payment method and order status validation
- ObjectId validation

### Response Helpers (`utils/responses.js`)
- Standardized response functions
- Paginated response builder
- Error response builder
- Success response builder

## Development Tips

1. **Testing Endpoints**: Use Postman or Thunder Client
2. **Check Logs**: Monitor console for detailed error messages
3. **Database**: Use MongoDB Compass to view data
4. **JWT Debugging**: Decode tokens at jwt.io
5. **Environment Variables**: Never commit `.env` file

## Future Enhancements
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Real-time order tracking
- [ ] Advanced analytics
- [ ] Promotional codes system
- [ ] Rating and reviews moderation
- [ ] Image upload with cloud storage
- [ ] Two-factor authentication
- [ ] API rate limiting
- [ ] Caching with Redis

## License
ISC

## Support
For issues or questions, please contact the development team.
