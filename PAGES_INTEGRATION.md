# Complete Frontend & Backend Pages Integration Guide

## Overview
This document provides complete information about all frontend pages and their backend integration for the Food Order Website project.

---

## 📄 FRONTEND PAGES

### 1. **Home Page** (`/`)
**File:** `frontend/src/pages/Home/Home.jsx`
- Main landing page with hero section
- Food display component with category filtering
- Restaurant information section
- Call-to-action buttons

**Features:**
- Displays all food items from backend
- Category-based filtering
- Add to cart functionality
- Responsive design

---

### 2. **Menu Page** (`/menu`)
**Files:** 
- `frontend/src/pages/Menu/Menu.jsx`
- `frontend/src/pages/Menu/Menu.css`

**Description:**
A dedicated page for browsing the complete menu with advanced filtering options.

**Features:**
- Full menu display with all food items
- Sidebar category filter
- Active category highlighting
- Responsive grid layout (3-4 columns on desktop, 2 on tablet, 1 on mobile)
- "No items" message for empty categories
- Sticky filter sidebar on desktop

**Components Used:**
- `FoodItem` - Individual food item display with price and add to cart
- `StoreContext` - Access to food_list from context

**UI/UX Elements:**
- Header with title and description
- Organized category buttons
- Smooth transitions and hover effects
- Orange (#ff6a00) accent color theme

**Example Usage:**
```jsx
import Menu from './pages/Menu/Menu'
// Already integrated in App.jsx
// Navigate to /menu
```

---

### 3. **Cart Page** (`/cart`)
**Files:**
- `frontend/src/pages/Cart/Cart.jsx`
- `frontend/src/pages/Cart/Cart.css`

**Description:**
Shopping cart page showing all items added to cart with quantity management.

**Features:**
- Display all cart items with images and prices
- Increase/decrease quantity buttons
- Remove item functionality (× button)
- Calculate subtotal and total
- Delivery fee ($2 for orders > $0)
- Empty cart state with "Continue Shopping" button
- Promo code input field
- Checkout button (requires login)
- Responsive design

**Context Dependencies:**
- `cartItems` - Object with item IDs as keys and quantities as values
- `food_list` - Array of all food items for details
- `removeFromCart(itemId)` - Removes one item
- `addToCart(itemId)` - Adds one item
- `getTotalCartAmount()` - Returns total price
- `token` - User authentication check

**Cart Item Structure:**
```javascript
cartItems = {
  "item_id_1": 2,  // quantity 2
  "item_id_2": 1,  // quantity 1
}
```

**Styling:**
- Grid layout for cart items table
- Color-coded buttons (green for add, red for remove)
- Hover effects on buttons
- Professional card-style total section
- Mobile-friendly with adjusted grid columns

---

### 4. **Contact Us Page** (`/contact`)
**Files:**
- `frontend/src/pages/ContactUs/ContactUs.jsx`
- `frontend/src/pages/ContactUs/ContactUs.css`

**Description:**
Contact form page with restaurant information and message submission.

**Features:**
- Restaurant contact information (Location, Email, Phone, Hours)
- Contact form with validation
- Form fields:
  - Name (required, min 2 chars)
  - Email (required, valid email format)
  - Phone (optional)
  - Subject (required)
  - Message Type (dropdown: General, Feedback, Complaint, Business, Other)
  - Message (required, 10-1000 characters)
- Real-time character counter (0/1000)
- Form validation with error messages
- Success message after submission
- Error handling with user-friendly messages
- Loading state during submission
- Responsive design

**Form Validation:**
```javascript
- Name: minimum 2 characters
- Email: valid email format
- Subject: required field
- Message: 10-1000 characters
```

**Error States:**
- Invalid email format
- Message too short
- Network errors
- Server errors

**Success Message:**
- Displays for 5 seconds
- Form resets after successful submission

**Backend Integration:**
- POST to `http://localhost:4000/api/contact`
- Sends JSON with form data
- Handles errors gracefully
- Displays server error messages

**Contact Information Display:**
- 4 info boxes with icons
- Location, Email, Phone, Hours
- Clickable email and phone links
- Styled with orange accents

---

## 🔧 BACKEND API ENDPOINTS

### Contact Endpoints

#### 1. **Submit Contact Form** (Public)
**Endpoint:** `POST /api/contact`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Menu Inquiry",
  "message": "I would like to know more about your vegan options.",
  "type": "general"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Your message has been sent successfully. We will get back to you soon.",
  "contactId": "507f1f77bcf86cd799439011"
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

**Validation Rules:**
- name: required, min 2 chars
- email: required, valid email format
- subject: required
- message: required, min 10 chars, max 1000 chars
- type: optional, one of ['general', 'feedback', 'complaint', 'business', 'other']

**Status Codes:**
- 201: Created successfully
- 400: Validation error
- 500: Server error

---

#### 2. **Get Contact Messages** (Admin Only)
**Endpoint:** `GET /api/contact/messages`
**Auth:** Required (Bearer token), Admin role

**Query Parameters:**
```
page=1
limit=10
status=new|read|replied|closed
type=general|feedback|complaint|business|other
priority=low|medium|high
search=query_string
```

**Response:**
```json
{
  "success": true,
  "messages": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "subject": "Menu Inquiry",
      "message": "I would like to know more...",
      "status": "new",
      "priority": "medium",
      "createdAt": "2026-01-19T10:30:00Z"
    }
  ],
  "total": 45,
  "pages": 5
}
```

---

#### 3. **Get Contact Stats** (Admin Only)
**Endpoint:** `GET /api/contact/stats`
**Auth:** Required (Bearer token), Admin role

**Response:**
```json
{
  "success": true,
  "stats": {
    "total": 100,
    "new": 25,
    "read": 40,
    "replied": 30,
    "closed": 5
  }
}
```

---

### Cart Endpoints

#### 1. **Get User's Cart**
**Endpoint:** `GET /api/cart`
**Auth:** Required (Bearer token)

**Response:**
```json
{
  "success": true,
  "cart": {
    "_id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "items": [
      {
        "_id": "507f1f77bcf86cd799439013",
        "foodId": {
          "_id": "507f1f77bcf86cd799439014",
          "name": "Margherita Pizza",
          "price": 12.99,
          "image": "url"
        },
        "quantity": 2
      }
    ],
    "totalPrice": 25.98
  }
}
```

---

#### 2. **Add to Cart**
**Endpoint:** `POST /api/cart/add`
**Auth:** Required (Bearer token)

**Request Body:**
```json
{
  "foodId": "507f1f77bcf86cd799439014",
  "quantity": 2
}
```

**Response:**
```json
{
  "success": true,
  "message": "Item added to cart successfully",
  "cart": { /* cart object */ }
}
```

---

#### 3. **Remove from Cart**
**Endpoint:** `POST /api/cart/remove`
**Auth:** Required (Bearer token)

**Request Body:**
```json
{
  "foodId": "507f1f77bcf86cd799439014"
}
```

---

#### 4. **Update Cart Item Quantity**
**Endpoint:** `PUT /api/cart/update`
**Auth:** Required (Bearer token)

**Request Body:**
```json
{
  "foodId": "507f1f77bcf86cd799439014",
  "quantity": 5
}
```

---

#### 5. **Clear Cart**
**Endpoint:** `DELETE /api/cart/clear`
**Auth:** Required (Bearer token)

**Response:**
```json
{
  "success": true,
  "message": "Cart cleared successfully"
}
```

---

### Food Endpoints

#### 1. **Get All Food Items**
**Endpoint:** `GET /api/food`
**Auth:** Not required

**Response:**
```json
{
  "success": true,
  "food_list": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "name": "Margherita Pizza",
      "description": "Classic pizza with tomato, mozzarella, and basil",
      "price": 12.99,
      "image": "https://example.com/pizza.jpg",
      "category": "Pizza",
      "rating": 4.5,
      "reviews": 128,
      "vegetarian": true
    }
  ]
}
```

---

#### 2. **Get Food by Category**
**Endpoint:** `GET /api/food/category/:categoryName`
**Auth:** Not required

**Response:**
```json
{
  "success": true,
  "category": "Pizza",
  "items": [ /* food items */ ]
}
```

---

## 📱 FRONTEND STRUCTURE

```
frontend/
├── src/
│   ├── App.jsx (Routes configured here)
│   ├── context/
│   │   └── StoreContext.jsx (Global state management)
│   ├── pages/
│   │   ├── Home/
│   │   ├── Menu/
│   │   │   ├── Menu.jsx
│   │   │   └── Menu.css
│   │   ├── Cart/
│   │   │   ├── Cart.jsx
│   │   │   └── Cart.css
│   │   ├── ContactUs/
│   │   │   ├── ContactUs.jsx
│   │   │   └── ContactUs.css
│   │   └── PlaceOrder/
│   ├── components/
│   │   ├── Navbar/
│   │   ├── FoodItem/
│   │   ├── FoodDisplay/
│   │   └── Footer/
│   └── assets/
```

---

## 🔌 BACKEND STRUCTURE

```
backend/
├── server.js
├── config/
│   └── database.js
├── models/
│   ├── Contact.js
│   ├── Cart.js
│   ├── Food.js
│   ├── User.js
│   └── Order.js
├── controllers/
│   ├── contactController.js
│   ├── cartController.js
│   ├── foodController.js
│   └── ...
├── routes/
│   ├── contact.js
│   ├── cart.js
│   ├── food.js
│   └── ...
└── middleware/
    ├── auth.js
    └── errorHandler.js
```

---

## 🚀 NAVIGATION FLOW

```
Navbar
├── Home (/)
│   ├── Browse Food
│   ├── Add to Cart
│   └── View Details
├── Menu (/menu)
│   ├── Filter by Category
│   └── Add to Cart
├── Cart (/cart)
│   ├── Manage Quantities
│   ├── Apply Promo Code
│   └── Checkout
├── Contact Us (/contact)
│   ├── View Info
│   └── Submit Form
└── PlaceOrder (/order)
    ├── Delivery Address
    ├── Payment Info
    └── Confirm Order
```

---

## ⚙️ APP.JSX ROUTES

```jsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/menu" element={<Menu />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/order" element={<PlaceOrder />} />
  <Route path="/contact" element={<ContactUs />} />
</Routes>
```

---

## 📊 CONTEXT API - StoreContext

**State Variables:**
- `cartItems` - Object with item quantities
- `food_list` - Array of all food items
- `token` - User authentication token
- `user` - Current user data

**Methods:**
- `addToCart(itemId)` - Add item to cart
- `removeFromCart(itemId)` - Remove item from cart
- `getTotalCartAmount()` - Calculate total price
- `getTotalCartItems()` - Get total items count
- `setToken(token)` - Set auth token
- `setUser(user)` - Set user data

---

## 🔐 AUTHENTICATION

### Protected Routes
- `/cart` - Requires token, shows login prompt if not authenticated
- `/order` - Requires token, redirects if not authenticated
- Cart operations - All require Bearer token

### Public Routes
- `/` - Home page (no auth required)
- `/menu` - Menu page (no auth required)
- `/contact` - Contact page (no auth required)

### Backend Auth Header
```
Authorization: Bearer <token>
```

---

## 🎨 DESIGN SYSTEM

### Color Scheme
- Primary Orange: `#ff6a00`
- Dark Gray: `#262626`
- Light Gray: `#808080`
- Border: `#e5e5e5`
- Background: `#fafafa`

### Typography
- Headers: 600-700 font weight
- Body: 400 font weight
- Button text: 600 font weight

### Spacing
- Section gap: 50px
- Component gap: 25px
- Padding: 20-40px

### Border Radius
- Large: 12px (cards)
- Medium: 8px (inputs, buttons)
- Small: 4px (icons)

---

## 🧪 TESTING GUIDE

### Manual Testing Checklist

**Menu Page:**
- [ ] All categories display correctly
- [ ] Clicking category filters items
- [ ] Items display in grid layout
- [ ] Add to cart buttons work
- [ ] Responsive on mobile/tablet

**Cart Page:**
- [ ] Empty cart message displays when no items
- [ ] Items display with correct info
- [ ] Add/remove buttons update quantity
- [ ] Total calculations are correct
- [ ] Delivery fee calculates ($2 for orders > $0)
- [ ] Checkout button requires login
- [ ] Responsive layout

**Contact Page:**
- [ ] All info sections display
- [ ] Form fields are interactive
- [ ] Validation works (required fields, email format)
- [ ] Character counter updates
- [ ] Submit sends data to backend
- [ ] Success message displays
- [ ] Form resets after submit
- [ ] Error messages display correctly

---

## 🐛 TROUBLESHOOTING

### Common Issues

**Menu page shows no items:**
- Check if food_list is properly fetched
- Verify StoreContext is wrapping App
- Check browser console for errors

**Cart not updating:**
- Check StoreContext is initialized
- Verify cartItems state is updating
- Check component is using useContext hook

**Contact form not submitting:**
- Verify backend server is running on port 4000
- Check API endpoint URL is correct
- Check CORS settings in server.js
- Verify network tab for request/response

**Styling issues:**
- Check CSS file is imported
- Verify class names match CSS selectors
- Check for CSS conflicts

---

## 📝 NOTES

1. **Local Storage:** Cart items are stored in component state. For persistence, implement localStorage or backend storage.

2. **API Base URL:** Currently hardcoded to `http://localhost:4000`. Consider moving to environment variable.

3. **Error Handling:** All API calls have basic error handling. Can be enhanced with Axios or custom hooks.

4. **Validation:** Frontend validation is present. Backend validation is also required for security.

5. **Styling:** All pages use CSS modules. Consider using CSS-in-JS for large projects.

---

## 🔗 RELATED FILES

- Authentication: `backend/routes/auth.js`
- Order Processing: `backend/routes/order.js`
- Payment: `backend/routes/payment.js`
- Notifications: `backend/utils/notifications.js`

---

Last Updated: January 19, 2026
Version: 1.0
