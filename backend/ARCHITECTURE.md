# Backend Architecture & System Design

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND CLIENTS                          │
│  (Web App, Mobile App, Admin Dashboard)                         │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                    HTTP/HTTPS │ REST API Calls
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                      EXPRESS.JS SERVER                           │
│  (Node.js Backend running on PORT 4000)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                  MIDDLEWARE LAYER                         │  │
│  ├───────────────────────────────────────────────────────────┤  │
│  │ • CORS & Security Headers                                 │  │
│  │ • Request Logging                                         │  │
│  │ • Rate Limiting                                           │  │
│  │ • Body Parser (JSON)                                      │  │
│  └───────────────────────────────────────────────────────────┘  │
│                               │                                   │
│                               ▼                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                  AUTHENTICATION LAYER                     │  │
│  ├───────────────────────────────────────────────────────────┤  │
│  │ • JWT Token Verification                                 │  │
│  │ • Role-Based Access Control                              │  │
│  │ • Protected Route Check                                  │  │
│  └───────────────────────────────────────────────────────────┘  │
│                               │                                   │
│                               ▼                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                   ROUTE LAYER (12 files)                 │  │
│  ├───────────────────────────────────────────────────────────┤  │
│  │ /auth    /food   /cart   /order   /payment   /user        │  │
│  │ /review  /admin  /promo  /contact /home     /mobile       │  │
│  └───────────────────────────────────────────────────────────┘  │
│                               │                                   │
│                               ▼                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │              CONTROLLER LAYER (12 files)                 │  │
│  ├───────────────────────────────────────────────────────────┤  │
│  │ • Business Logic                                          │  │
│  │ • Data Validation                                         │  │
│  │ • Error Handling                                          │  │
│  │ • Database Operations                                     │  │
│  └───────────────────────────────────────────────────────────┘  │
│                               │                                   │
│                               ▼                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │               UTILITY LAYER                              │  │
│  ├───────────────────────────────────────────────────────────┤  │
│  │ • Validators (20+ functions)                             │  │
│  │ • Response Helpers (15+ functions)                       │  │
│  │ • Constants (200+ values)                                │  │
│  │ • Email Notifications                                    │  │
│  └───────────────────────────────────────────────────────────┘  │
│                               │                                   │
└───────────────────────────────┼───────────────────────────────────┘
                                │
                    Database    │ Stripe API
                    Operations  │ Calls
                    Queries     │
                                ▼
        ┌───────────────────────────────────────────┐
        │      EXTERNAL SERVICES                    │
        ├───────────────────────────────────────────┤
        │                                            │
        │  ┌──────────────────────────────────────┐ │
        │  │   MongoDB Atlas / Local MongoDB      │ │
        │  ├──────────────────────────────────────┤ │
        │  │ • 7 Collections (User, Food, etc.)   │ │
        │  │ • Indexes for Performance            │ │
        │  │ • Data Persistence                   │ │
        │  └──────────────────────────────────────┘ │
        │                                            │
        │  ┌──────────────────────────────────────┐ │
        │  │   Stripe Payment Gateway             │ │
        │  ├──────────────────────────────────────┤ │
        │  │ • Payment Processing                 │ │
        │  │ • Webhook Handling                   │ │
        │  │ • Refund Management                  │ │
        │  └──────────────────────────────────────┘ │
        │                                            │
        └───────────────────────────────────────────┘
```

---

## Request Flow Diagram

```
Frontend Request
       │
       ▼
┌──────────────────────────────────┐
│  1. HTTP Request Received        │
│     (with path, method, headers) │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  2. Security & CORS Check        │
│     (Middleware)                 │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  3. Parse Request Body           │
│     (JSON Parser)                │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  4. Route Matching               │
│     (Find appropriate route)     │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  5. Authentication Check         │
│     (Verify JWT token if needed) │
└──────────┬───────────────────────┘
           │
           ├─ If Invalid → Return 401
           │
           ▼
┌──────────────────────────────────┐
│  6. Authorization Check          │
│     (Check role/permissions)     │
└──────────┬───────────────────────┘
           │
           ├─ If Forbidden → Return 403
           │
           ▼
┌──────────────────────────────────┐
│  7. Input Validation             │
│     (Validate request data)      │
└──────────┬───────────────────────┘
           │
           ├─ If Invalid → Return 400
           │
           ▼
┌──────────────────────────────────┐
│  8. Call Controller Function     │
│     (Execute business logic)     │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  9. Database Operations          │
│     (Query/Insert/Update)        │
└──────────┬───────────────────────┘
           │
           ├─ Error → Return 500
           │
           ▼
┌──────────────────────────────────┐
│  10. Format Response             │
│      (Use response helpers)      │
└──────────┬───────────────────────┘
           │
           ▼
┌──────────────────────────────────┐
│  11. Send JSON Response          │
│      (success/data/error)        │
└──────────┬───────────────────────┘
           │
           ▼
       Frontend
```

---

## Data Model Relationships

```
USER (Collection: users)
├── _id (ObjectId)
├── name
├── email (unique)
├── password (hashed)
├── phone
├── role (user/admin)
├── avatar
├── addresses[]
├── createdAt
└── updatedAt
    │
    ├─→ ORDERS (one-to-many)
    ├─→ CART (one-to-one)
    ├─→ REVIEWS (one-to-many)
    └─→ ADDRESSES (one-to-many)

FOOD (Collection: foods)
├── _id (ObjectId)
├── name
├── price
├── category
├── description
├── image
├── rating (calculated)
├── reviews (count)
├── isAvailable
├── createdAt
└── updatedAt
    │
    ├─→ CART ITEMS (one-to-many)
    ├─→ ORDER ITEMS (one-to-many)
    └─→ REVIEWS (one-to-many)

ORDER (Collection: orders)
├── _id (ObjectId)
├── userId (FK to USER)
├── items[] {
│   ├── foodId (FK to FOOD)
│   ├── quantity
│   └── price
├── totalAmount
├── finalAmount
├── deliveryAddress
├── orderStatus
├── paymentStatus
├── createdAt
└── updatedAt
    │
    └─→ PAYMENT (one-to-one)

CART (Collection: carts)
├── _id (ObjectId)
├── userId (FK to USER)
├── items[] {
│   ├── foodId (FK to FOOD)
│   └── quantity
├── totalPrice
├── discountApplied
├── createdAt
└── updatedAt

REVIEW (Collection: reviews)
├── _id (ObjectId)
├── foodId (FK to FOOD)
├── userId (FK to USER)
├── rating (1-5)
├── comment
├── helpful
├── isVerifiedPurchase
├── createdAt
└── updatedAt

PROMOCODE (Collection: promocodes)
├── _id (ObjectId)
├── code (unique)
├── discount
├── discountType
├── minOrderValue
├── maxUses
├── usedCount
├── validFrom
├── validTill
├── isActive
├── createdAt
└── updatedAt

CONTACT (Collection: contacts)
├── _id (ObjectId)
├── name
├── email
├── phone
├── subject
├── message
├── type (general/feedback/complaint/business)
├── status (new/read/replied/closed)
├── reply
├── repliedBy (admin id)
├── repliedAt
├── priority (low/medium/high)
├── createdAt
└── updatedAt
```

---

## Authentication Flow

```
1. USER REGISTRATION
   ┌─────────────────────────┐
   │ POST /auth/register     │
   │ {name, email, pwd,...}  │
   └──────────┬──────────────┘
              │
              ▼
   ┌─────────────────────────┐
   │ Validate Input          │
   └──────────┬──────────────┘
              │
              ▼
   ┌─────────────────────────┐
   │ Hash Password (bcryptjs)│
   └──────────┬──────────────┘
              │
              ▼
   ┌─────────────────────────┐
   │ Create User in DB       │
   └──────────┬──────────────┘
              │
              ▼
   ┌─────────────────────────┐
   │ Generate JWT Token      │
   │ (24 hour expiry)        │
   └──────────┬──────────────┘
              │
              ▼
   ┌─────────────────────────┐
   │ Return Token & User     │
   └─────────────────────────┘

2. USER LOGIN
   ┌─────────────────────────┐
   │ POST /auth/login        │
   │ {email, password}       │
   └──────────┬──────────────┘
              │
              ▼
   ┌─────────────────────────┐
   │ Find User by Email      │
   └──────────┬──────────────┘
              │
              ├─ Not Found → Return 404
              │
              ▼
   ┌─────────────────────────┐
   │ Compare Password Hashes │
   │ (bcryptjs.compare)      │
   └──────────┬──────────────┘
              │
              ├─ Invalid → Return 401
              │
              ▼
   ┌─────────────────────────┐
   │ Generate JWT Token      │
   └──────────┬──────────────┘
              │
              ▼
   ┌─────────────────────────┐
   │ Return Token & User     │
   └─────────────────────────┘

3. PROTECTED REQUESTS
   ┌─────────────────────────────────────┐
   │ Include Token in Headers            │
   │ Authorization: Bearer <token>       │
   └──────────┬────────────────────────┘
              │
              ▼
   ┌─────────────────────────┐
   │ Extract Token from Header
   └──────────┬──────────────┘
              │
              ├─ Not Provided → Return 401
              │
              ▼
   ┌─────────────────────────┐
   │ Verify Token           │
   │ (jwt.verify)           │
   └──────────┬──────────────┘
              │
              ├─ Invalid/Expired → Return 401
              │
              ▼
   ┌─────────────────────────┐
   │ Get User from Token     │
   │ (decode payload)        │
   └──────────┬──────────────┘
              │
              ▼
   ┌─────────────────────────┐
   │ Check Authorization     │
   │ (role/permissions)      │
   └──────────┬──────────────┘
              │
              ├─ Forbidden → Return 403
              │
              ▼
   ┌─────────────────────────┐
   │ Process Request         │
   │ (business logic)        │
   └─────────────────────────┘
```

---

## Payment Flow (Stripe)

```
1. USER CHECKOUT
   ┌──────────────────────────────┐
   │ POST /payment/create-intent  │
   │ {orderId, amount}            │
   └──────────┬───────────────────┘
              │
              ▼
   ┌──────────────────────────────┐
   │ Validate Order               │
   └──────────┬───────────────────┘
              │
              ▼
   ┌──────────────────────────────┐
   │ Call Stripe API              │
   │ (stripe.paymentIntents)      │
   └──────────┬───────────────────┘
              │
              ▼
   ┌──────────────────────────────┐
   │ Return clientSecret          │
   │ to Frontend                  │
   └──────────┬───────────────────┘
              │
              ▼
   ┌──────────────────────────────┐
   │ Frontend shows Payment Form  │
   │ (Stripe Elements)            │
   └──────────────────────────────┘

2. USER PAYS
   ┌──────────────────────────────┐
   │ User enters card details     │
   │ Clicks Pay                   │
   └──────────┬───────────────────┘
              │
              ▼
   ┌──────────────────────────────┐
   │ Frontend calls Stripe API    │
   │ (confirmCardPayment)         │
   └──────────┬───────────────────┘
              │
              ├─ Payment Declined
              │  └─→ Show Error
              │
              ├─ Payment Succeeded
              │  └─→ Send to Backend
              │
              ▼
   ┌──────────────────────────────┐
   │ POST /payment/confirm        │
   │ {paymentIntentId, orderId}   │
   └──────────┬───────────────────┘
              │
              ▼
   ┌──────────────────────────────┐
   │ Verify Payment (webhook)     │
   │ Stripe notifies Backend      │
   └──────────┬───────────────────┘
              │
              ▼
   ┌──────────────────────────────┐
   │ Update Order Status          │
   │ (payment completed)          │
   └──────────┬───────────────────┘
              │
              ▼
   ┌──────────────────────────────┐
   │ Return Success to Frontend   │
   │ Order Created & Confirmed    │
   └──────────────────────────────┘
```

---

## File Organization

```
Backend/
│
├── 📁 config/
│   ├── database.js          → MongoDB connection setup
│   └── apiConfig.js         → API configuration constants
│
├── 📁 controllers/          (Business Logic)
│   ├── authController.js    → Auth operations
│   ├── foodController.js    → Food CRUD & search
│   ├── cartController.js    → Cart management
│   ├── orderController.js   → Order operations
│   ├── paymentController.js → Stripe payments
│   ├── userController.js    → User profile
│   ├── reviewController.js  → Reviews system
│   ├── adminController.js   → Admin dashboard
│   ├── promoController.js   → Promo codes
│   ├── contactController.js → Contact forms
│   ├── homeController.js    → Home/menu data
│   └── mobileController.js  → Mobile endpoints
│
├── 📁 middleware/           (Middleware)
│   ├── auth.js              → JWT verification
│   ├── errorHandler.js      → Error handling
│   └── customMiddleware.js  → Custom middleware
│
├── 📁 models/               (Database Schemas)
│   ├── User.js
│   ├── Food.js
│   ├── Cart.js
│   ├── Order.js
│   ├── Review.js
│   ├── PromoCode.js
│   └── Contact.js
│
├── 📁 routes/               (API Routes)
│   ├── auth.js
│   ├── food.js
│   ├── cart.js
│   ├── order.js
│   ├── payment.js
│   ├── user.js
│   ├── review.js
│   ├── admin.js
│   ├── promo.js
│   ├── contact.js
│   ├── home.js
│   └── mobile.js
│
├── 📁 utils/                (Utilities)
│   ├── validators.js        → 20+ validation functions
│   ├── responses.js         → 15+ response helpers
│   ├── constants.js         → 200+ constants
│   └── notifications.js     → Email templates
│
├── 📄 server.js             → Main server file
├── 📄 package.json          → Dependencies
├── 📄 .env.example          → Environment template
│
└── 📁 Documentation/
    ├── README.md            → Setup guide
    ├── API_COMPLETE_GUIDE.md → All endpoints
    ├── FRONTEND_INTEGRATION.md → Integration guide
    ├── API_EXAMPLES.md      → cURL examples
    ├── COMPLETION_CHECKLIST.md → Feature tracking
    ├── BACKEND_SUMMARY.md   → Project summary
    └── ARCHITECTURE.md      → This file
```

---

## Error Handling Flow

```
Request Processing
    │
    ▼
Try Block
    │
    ├─ Validation Error → 400 Bad Request
    │  {success: false, errorType: "ValidationError"}
    │
    ├─ Authentication Error → 401 Unauthorized
    │  {success: false, errorType: "AuthenticationError"}
    │
    ├─ Authorization Error → 403 Forbidden
    │  {success: false, errorType: "AuthorizationError"}
    │
    ├─ Not Found Error → 404 Not Found
    │  {success: false, errorType: "NotFoundError"}
    │
    ├─ Duplicate Key Error → 409 Conflict
    │  {success: false, errorType: "ConflictError"}
    │
    └─ Database Error → 500 Server Error
       {success: false, errorType: "ServerError"}
    │
    ▼
Global Error Handler Middleware
    │
    ├─ Log Error
    ├─ Format Response
    └─ Send to Frontend
```

---

## Deployment Architecture

```
Production Server
│
├─ Node.js Process (PM2)
│  └─ Express Server
│     └─ Listens on PORT 4000
│
├─ Database Layer
│  └─ MongoDB Atlas (Cloud)
│     └─ 7 Collections
│
├─ Payment Processing
│  └─ Stripe API (Cloud)
│     └─ Webhooks Enabled
│
├─ Security
│  ├─ HTTPS/SSL Certificate
│  ├─ Environment Variables
│  ├─ CORS Whitelist
│  └─ Rate Limiting
│
└─ Monitoring
   ├─ Error Logging
   ├─ Request Logging
   └─ Performance Metrics
```

---

## Scalability Considerations

```
Current Setup (Single Server)
┌─────────────────────────┐
│  Express Server (1 CPU) │
│  + MongoDB Connection   │
└─────────────────────────┘

Future Scaling (Horizontal)
┌─────────┐  ┌─────────┐  ┌─────────┐
│ Server 1│  │ Server 2│  │ Server 3│
└────┬────┘  └────┬────┘  └────┬────┘
     │           │           │
     └───────┬───┴───────┬───┘
             │           │
         ┌───▼────┐  ┌───▼─────┐
         │ Nginx  │  │ MongoDB  │
         │ (LB)   │  │ Cluster  │
         └────────┘  └──────────┘
```

---

**Architecture Complete & Ready for Implementation!** ✅
