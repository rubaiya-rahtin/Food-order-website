# Quick Reference Card

## 🚀 Start Backend
```bash
npm install
npm start
# Runs on http://localhost:4000
```

## 📚 Documentation Map

| Document | Purpose |
|----------|---------|
| **README.md** | Setup & development guide |
| **API_COMPLETE_GUIDE.md** | Full endpoint reference (70+) |
| **FRONTEND_INTEGRATION.md** | How to integrate frontend |
| **API_EXAMPLES.md** | cURL/Postman examples |
| **BACKEND_SUMMARY.md** | Project overview |
| **COMPLETION_CHECKLIST.md** | Feature tracking |
| **ARCHITECTURE.md** | System design & diagrams |

## 🔗 API Routes

### Public Routes
```
GET  /api/health                      - Health check
POST /api/auth/register               - Register
POST /api/auth/login                  - Login
GET  /api/food/all                    - List foods
GET  /api/home/                       - Home data
GET  /api/mobile/app-data             - Mobile data
POST /api/contact/submit              - Contact form
```

### Protected Routes (need token)
```
GET  /api/cart/                       - Get cart
POST /api/cart/add                    - Add to cart
POST /api/orders/create               - Create order
GET  /api/user/profile                - User profile
POST /api/reviews/add                 - Add review
POST /api/payment/create-intent       - Pay
```

### Admin Routes (need admin token)
```
GET  /api/admin/dashboard             - Stats
POST /api/promo/create                - Create promo
GET  /api/contact/messages            - Messages
```

## 🏗️ Project Structure

```
Controllers    12 files  50+ functions
Routes         12 files  70+ endpoints
Models         7 files   Database schemas
Middleware     3 files   Auth, errors, custom
Utils          4 files   Validators, responses, helpers
Docs           7 files   Complete documentation
```

## 💾 Database Models

| Model | Purpose |
|-------|---------|
| User | User accounts & profiles |
| Food | Menu items |
| Cart | Shopping cart |
| Order | Orders |
| Review | Ratings & reviews |
| PromoCode | Discounts |
| Contact | Support messages |

## 🔐 Authentication

1. Register/Login → Get JWT token
2. Add to headers: `Authorization: Bearer <token>`
3. Backend verifies token on protected routes

## 📝 Request Format

```javascript
// POST request example
fetch('http://localhost:4000/api/cart/add', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    foodId: '507f1f77bcf86cd799439011',
    quantity: 2
  })
})
```

## ✅ Response Format

```javascript
// Success
{
  "success": true,
  "message": "Operation successful",
  "data": { /* data */ }
}

// Error
{
  "success": false,
  "message": "Error description",
  "errorType": "ValidationError"
}
```

## 🚨 HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | ✅ Success |
| 201 | ✅ Created |
| 400 | ❌ Bad Request |
| 401 | ❌ Unauthorized |
| 403 | ❌ Forbidden |
| 404 | ❌ Not Found |
| 409 | ❌ Conflict |
| 500 | ❌ Server Error |

## 🔄 Common Workflows

### User Registration & Login
```
1. POST /auth/register → Get token
2. Store token in localStorage
3. Use token for future requests
```

### Shopping Flow
```
1. GET /food/all → Browse items
2. POST /cart/add → Add to cart
3. GET /cart/ → View cart
4. POST /orders/create → Create order
5. POST /payment/create-intent → Pay
```

### Contact Support
```
1. POST /contact/submit → Send message
2. Admin replies via dashboard
3. User sees reply in messages
```

## 📱 Mobile App
```
GET /api/mobile/app-data      - Init data
GET /api/mobile/menu           - Optimized menu
POST /api/mobile/cart/quick-add - Fast add
GET /api/mobile/notifications  - Updates
```

## 🔑 Environment Variables

```env
PORT=4000
MONGODB_URI=mongodb://localhost:27017/foodorder
JWT_SECRET=your_secret
STRIPE_SECRET_KEY=sk_test_...
CORS_ORIGIN=http://localhost:5173
```

## 🧪 Test with cURL

```bash
# Health check
curl http://localhost:4000/api/health

# Get foods
curl http://localhost:4000/api/food/all

# Login (get token)
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"pass"}'

# Use token
curl http://localhost:4000/api/cart/ \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 📊 Endpoints by Count

| Category | Count |
|----------|-------|
| Authentication | 4 |
| Food | 10+ |
| Cart | 5 |
| Orders | 6 |
| Payments | 4 |
| Users | 6 |
| Reviews | 6 |
| Admin | 5 |
| Promo | 4 |
| Contact | 6 |
| Home/Menu | 8 |
| Mobile | 10 |
| **TOTAL** | **70+** |

## 🎯 Features

✅ Full authentication (JWT)
✅ Food catalog (search, filter, sort)
✅ Shopping cart (add, remove, update)
✅ Order management (create, track, cancel)
✅ Stripe payments (intents, webhooks, refunds)
✅ Reviews (ratings, verified purchases)
✅ Admin dashboard (analytics, reports)
✅ Promo codes (validation, tracking)
✅ Contact system (support, feedback)
✅ Mobile endpoints (optimized)
✅ Home/menu pages (data aggregation)

## 🔒 Security Features

✅ JWT authentication
✅ Password hashing (bcryptjs)
✅ CORS protection
✅ Security headers
✅ Input validation (20+ validators)
✅ Rate limiting
✅ Role-based access control
✅ Secure error handling

## 📞 Support

- Check documentation files first
- Read code comments
- Run server in debug mode
- Check MongoDB connection
- Verify Stripe credentials
- Test with API_EXAMPLES.md

## ⚡ Performance Tips

1. Use pagination for lists
2. Cache home data on frontend
3. Implement request debouncing
4. Lazy load images
5. Use indexes in MongoDB
6. Monitor database queries

## 🚀 Deployment

1. Set environment variables
2. Configure MongoDB
3. Set up Stripe webhooks
4. Deploy to hosting (Heroku, AWS, etc.)
5. Enable HTTPS
6. Monitor logs

## 📦 Required Packages

```json
{
  "express": "^4.18.x",
  "mongoose": "^7.x.x",
  "jsonwebtoken": "^9.x.x",
  "bcryptjs": "^2.4.x",
  "stripe": "^12.x.x",
  "cors": "^2.8.x",
  "dotenv": "^16.x.x"
}
```

## 🎓 Learning Resources

- Express.js docs: https://expressjs.com
- MongoDB docs: https://docs.mongodb.com
- Stripe docs: https://stripe.com/docs
- JWT docs: https://jwt.io
- Node.js docs: https://nodejs.org

## ✨ Backend Status

🟢 **PRODUCTION READY**
- ✅ 70+ endpoints
- ✅ 12 controllers
- ✅ 7 database models
- ✅ 100% documented
- ✅ Tested & working
- ✅ Ready for frontend

---

**Questions?** Check FRONTEND_INTEGRATION.md or API_COMPLETE_GUIDE.md

**Let's build something awesome!** 🎉
