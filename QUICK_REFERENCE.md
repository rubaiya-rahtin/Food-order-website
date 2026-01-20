# Quick Reference - Pages Implementation

## 🎯 What's Implemented

### Frontend Pages ✅
- **Home** (`/`) - Main landing page with food display
- **Menu** (`/menu`) - Full menu with category filtering
- **Cart** (`/cart`) - Shopping cart with quantity management
- **Contact Us** (`/contact`) - Contact form with restaurant info
- **Place Order** (`/order`) - Checkout page (existing)

### Backend Endpoints ✅
- `POST /api/contact` - Submit contact form
- `GET /api/contact/messages` - Get messages (admin)
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add to cart
- `DELETE /api/cart/clear` - Clear cart
- All food and order endpoints already working

---

## 📂 File Locations

### Frontend New Files
```
frontend/src/pages/Menu/
├── Menu.jsx
└── Menu.css

frontend/src/pages/ContactUs/
├── ContactUs.jsx
└── ContactUs.css
```

### Updated Files
```
frontend/src/App.jsx (Routes added)
frontend/src/components/Navbar/Navbar.jsx (Navigation links added)
```

---

## 🔌 API Integration

### Base URL
```
http://localhost:4000
```

### Contact Form Submission
```javascript
POST /api/contact
{
  "name": "string",
  "email": "string",
  "phone": "string (optional)",
  "subject": "string",
  "message": "string",
  "type": "general|feedback|complaint|business|other"
}
```

### Response
```javascript
{
  "success": true,
  "message": "Your message has been sent successfully...",
  "contactId": "unique_id"
}
```

---

## 🎨 Styling Summary

| Page | Theme | Layout | Features |
|------|-------|--------|----------|
| Menu | Orange + Gray | Grid | Sidebar filter, responsive |
| Cart | Clean + Minimal | Flex | Item table, totals, promo |
| Contact | Professional | Two column | Info boxes, form |

---

## 🚀 Quick Start

### 1. Start Backend
```bash
cd backend
npm install
node server.js
# Server runs on http://localhost:4000
```

### 2. Start Frontend
```bash
cd frontend
npm install
npm run dev
# App runs on http://localhost:5173
```

### 3. Access Pages
- Menu: `http://localhost:5173/menu`
- Cart: `http://localhost:5173/cart`
- Contact: `http://localhost:5173/contact`

---

## 🧩 Component Dependencies

### Menu Page
- Requires: `StoreContext`, `FoodItem`, `menu_list`
- Provides: Category filtering, food grid

### Cart Page
- Requires: `StoreContext` with cart management
- Provides: Cart item display, checkout flow

### Contact Page
- Requires: Backend `/api/contact` endpoint
- Provides: Contact form, restaurant info

---

## ✨ Features

### Menu Page
✅ Full menu display
✅ Category filtering (sidebar)
✅ Responsive grid layout
✅ Add to cart buttons
✅ No items message

### Cart Page
✅ Item list with images
✅ Quantity controls (+/-)
✅ Remove item button
✅ Subtotal & delivery fee
✅ Promo code input
✅ Checkout button
✅ Empty cart state

### Contact Page
✅ Contact information (4 boxes)
✅ Validated form
✅ Character counter
✅ Message type dropdown
✅ Error handling
✅ Success message
✅ Loading state

---

## 🔐 Authentication

### Protected Pages
- `/cart` - Requires login
- `/order` - Requires login

### Public Pages
- `/` - No auth required
- `/menu` - No auth required
- `/contact` - No auth required

---

## 🎯 Forms

### Contact Form
```
Required Fields:
✓ Name (min 2 chars)
✓ Email (valid format)
✓ Subject
✓ Message (10-1000 chars)

Optional Fields:
- Phone
- Message Type
```

### Validation
- Real-time field validation
- Error messages display
- Form disabled during submission
- Clears on successful submit

---

## 📊 Data Flow

```
User Navigation (Navbar)
    ↓
Route in App.jsx
    ↓
Page Component Renders
    ↓
StoreContext (for food/cart data)
    ↓
Backend API (if needed)
    ↓
Display Data / Handle Errors
```

---

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Pages not showing | Check routes in App.jsx |
| Cart items not saving | Implement localStorage or backend persistence |
| Contact form not sending | Verify backend running on port 4000 |
| Styling looks wrong | Check CSS imports and class names |
| Images not loading | Verify image URLs in food_list |

---

## 📝 Environment Variables

### Backend (.env)
```
PORT=4000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:4000
```

---

## 🔗 Important Files

**Routing:**
- `frontend/src/App.jsx` - All routes defined here

**State Management:**
- `frontend/src/context/StoreContext.jsx` - Global state

**Navbar:**
- `frontend/src/components/Navbar/Navbar.jsx` - Navigation links

**Backend:**
- `backend/server.js` - Express setup
- `backend/routes/contact.js` - Contact endpoints
- `backend/controllers/contactController.js` - Contact logic

---

## 📱 Responsive Breakpoints

### Desktop
- Menu: 3-4 columns
- Full sidebar navigation
- Two-column contact layout

### Tablet
- Menu: 2 columns
- Responsive sidebar
- Stacked contact layout

### Mobile
- Menu: 1-2 columns
- Hamburger menu
- Single column contact layout

---

## ✅ Testing Checklist

- [ ] All pages load without errors
- [ ] Navigation works (all links functional)
- [ ] Menu page filters by category
- [ ] Cart shows items and calculates totals
- [ ] Contact form validates and submits
- [ ] Responsive on mobile/tablet/desktop
- [ ] Images load properly
- [ ] API calls successful
- [ ] Error messages display
- [ ] Authentication flows work

---

## 🎓 Learning Resources

- React Router: https://reactrouter.com
- Context API: https://react.dev/reference/react/useContext
- Fetch API: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API
- Express.js: https://expressjs.com

---

## 📞 Support

For issues or questions:
1. Check console for errors
2. Verify backend is running
3. Check API endpoints in browser DevTools
4. Review PAGES_INTEGRATION.md for detailed docs

---

Last Updated: January 19, 2026
