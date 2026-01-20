# FoodHub Backend Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env` and update with your credentials:
```bash
cp .env.example .env
```

### 3. Start Server
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

### 4. Verify Server
Visit `http://localhost:4000/api/health` in your browser
Expected response: `{ "message": "Server is running successfully" }`

---

## API Features Overview

### 🔐 Authentication System
- User registration and login
- JWT token-based authentication
- Password hashing with bcryptjs
- Protected routes with role-based authorization

### 🍽️ Food Menu Management
- Browse all foods with filters
- Search by name or description
- Filter by category, price, ratings, and dietary preferences
- Get trending and top-rated foods
- Quick items (fast preparation time)
- Food recommendations based on category

### 🛒 Shopping Cart
- Add/remove items from cart
- Update item quantities
- Real-time total calculation
- Clear entire cart

### 📦 Order Management
- Create orders from cart
- View order history
- Track order status
- Cancel orders
- Admin order management

### 💳 Payment Integration
- Stripe payment processing
- Multiple payment methods support
- Payment intent creation
- Refund processing
- Webhook handling

### ⭐ Reviews & Ratings
- Leave reviews and ratings
- View food reviews
- Mark reviews as helpful
- Update/delete own reviews
- Verified purchase badges

### 👤 User Management
- User profiles
- Address management
- Password change
- Profile updates

### 📊 Admin Dashboard
- Sales statistics
- Revenue analytics
- Order analytics
- User analytics
- Food popularity metrics
- Monthly revenue reports

---

## API Testing Guide

### Using Postman/Thunder Client

#### 1. Register User
```
POST http://localhost:4000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### 2. Login
```
POST http://localhost:4000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```
Save the returned `token` for protected endpoints.

#### 3. Get All Foods
```
GET http://localhost:4000/api/food?page=1&limit=10
```

#### 4. Search Foods
```
GET http://localhost:4000/api/food/search?query=pizza
```

#### 5. Add to Cart
```
POST http://localhost:4000/api/cart/add
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "foodId": "food_id_here",
  "quantity": 2
}
```

#### 6. Create Order
```
POST http://localhost:4000/api/orders
Authorization: Bearer <your_token>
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
  "paymentMethod": "stripe"
}
```

#### 7. Add Review
```
POST http://localhost:4000/api/reviews
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "foodId": "food_id_here",
  "rating": 5,
  "comment": "Delicious and fresh!"
}
```

---

## Database Setup

### Using Local MongoDB

1. **Install MongoDB Community Edition**
   - Windows: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/
   - Mac: `brew install mongodb-community`
   - Linux: Follow official docs

2. **Start MongoDB**
   ```bash
   # Windows
   mongod
   
   # Mac/Linux
   brew services start mongodb-community
   ```

3. **Connect**
   ```bash
   mongosh
   ```

### Using MongoDB Atlas (Cloud)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/foodhub
   ```

---

## Project Structure Explained

```
backend/
├── config/
│   └── database.js           # Database connection setup
│
├── controllers/              # Business logic
│   ├── authController.js     # Auth logic
│   ├── foodController.js     # Food operations
│   ├── cartController.js     # Cart operations
│   ├── orderController.js    # Order operations
│   ├── paymentController.js  # Payment processing
│   ├── reviewController.js   # Review operations
│   ├── userController.js     # User operations
│   └── adminController.js    # Admin operations
│
├── middleware/
│   ├── auth.js              # JWT verification & authorization
│   └── errorHandler.js      # Global error handling
│
├── models/                  # Database schemas
│   ├── User.js              # User schema
│   ├── Food.js              # Food schema
│   ├── Order.js             # Order schema
│   ├── Cart.js              # Cart schema
│   └── Review.js            # Review schema
│
├── routes/                  # API endpoints
│   ├── auth.js              # Auth endpoints
│   ├── food.js              # Food endpoints
│   ├── cart.js              # Cart endpoints
│   ├── order.js             # Order endpoints
│   ├── payment.js           # Payment endpoints
│   ├── review.js            # Review endpoints
│   ├── user.js              # User endpoints
│   └── admin.js             # Admin endpoints
│
├── utils/
│   ├── validators.js        # Input validation functions
│   └── responses.js         # Response helper functions
│
├── server.js                # Main application file
├── package.json             # Dependencies
├── .env                     # Environment variables
├── .env.example             # Example env file
└── API_DOCUMENTATION.md     # API docs
```

---

## Common Issues & Solutions

### MongoDB Connection Error
**Problem**: `MongoServerError: connect ECONNREFUSED`
**Solution**: Ensure MongoDB is running locally or check cloud connection string

### JWT Token Expired
**Problem**: `Token expired`
**Solution**: Login again to get a new token

### CORS Error
**Problem**: `Access to XMLHttpRequest blocked by CORS`
**Solution**: Check `CORS_ORIGIN` in `.env` matches your frontend URL

### Stripe Error
**Problem**: `Invalid API Key`
**Solution**: Verify Stripe keys in `.env` are correct

### Port Already in Use
**Problem**: `EADDRINUSE: address already in use :::4000`
**Solution**: 
```bash
# Kill process on port 4000
# Windows
netstat -ano | findstr :4000
taskkill /PID <pid> /F

# Mac/Linux
lsof -i :4000
kill -9 <pid>
```

---

## Development Commands

```bash
# Start development server
npm run dev

# Start production server
npm start

# Install new package
npm install <package-name>

# Remove package
npm uninstall <package-name>

# View all dependencies
npm list
```

---

## Next Steps

1. **Setup Frontend**: Connect React frontend to these APIs
2. **Add Tests**: Implement unit and integration tests
3. **Deploy**: Deploy to Heroku, Railway, or AWS
4. **Monitor**: Set up logging and monitoring
5. **Optimize**: Add caching, rate limiting, and performance optimizations

---

## Contact & Support

For issues or questions:
1. Check API_DOCUMENTATION.md
2. Review error messages in server logs
3. Test endpoints in Postman
4. Check MongoDB data integrity

---

## Additional Resources

- [Express.js Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [JWT.io](https://jwt.io/)
- [Stripe Docs](https://stripe.com/docs)
- [Mongoose Docs](https://mongoosejs.com/)

Happy Coding! 🍔
