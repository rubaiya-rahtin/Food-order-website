# Frontend Integration Guide

This guide helps the frontend team integrate with the backend API.

## Quick Reference

### Base URL
```
http://localhost:4000/api
```

### Authentication Token
After login, you'll receive a JWT token. Include it in all protected requests:
```javascript
headers: {
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json'
}
```

## Complete API Routes Map

### Public Routes (No Token Required)

#### Authentication
```
POST   /auth/register          - Create account
POST   /auth/login             - Login
POST   /auth/logout            - Logout
POST   /auth/refresh-token     - Refresh JWT
```

#### Food
```
GET    /food/all               - List all foods with pagination
GET    /food/:id               - Get food detail
GET    /food/categories        - Get all categories
GET    /food/search            - Search foods
GET    /food/trending          - Trending foods
GET    /food/top-rated         - Top rated foods
```

#### Home & Menu
```
GET    /home/                  - Home page data
GET    /home/menu              - Menu with filters
GET    /home/featured          - Featured items
GET    /home/offers            - Special offers
GET    /home/categories/count  - Categories with item counts
GET    /home/statistics        - Platform statistics
GET    /home/search/suggestions - Search autocomplete
GET    /home/bestsellers       - Best selling items
```

#### Mobile
```
GET    /mobile/app-data        - Mobile app initialization
GET    /mobile/menu            - Mobile optimized menu
GET    /mobile/food/:id        - Mobile food detail
GET    /mobile/search          - Mobile search
GET    /mobile/settings        - App configuration & settings
```

#### Promo
```
GET    /promo/available        - Get active promo codes
POST   /promo/validate         - Validate promo code
```

#### Contact
```
POST   /contact/submit         - Submit contact form
GET    /contact/stats          - Contact statistics (public view)
```

---

### Protected Routes (Token Required)

#### User Profile
```
GET    /user/profile           - Get user profile
PUT    /user/profile           - Update profile
PUT    /user/change-password   - Change password
POST   /user/address           - Add address
GET    /user/addresses         - Get all addresses
DELETE /user/address/:id       - Delete address
```

#### Cart Management
```
GET    /cart/                  - Get user cart
POST   /cart/add               - Add item to cart
PUT    /cart/update/:foodId    - Update quantity
DELETE /cart/remove/:foodId    - Remove item
DELETE /cart/clear             - Clear entire cart
```

#### Orders
```
POST   /orders/create          - Create new order
GET    /orders/my-orders       - Get user's orders
GET    /orders/:id             - Get order details
GET    /orders/:id/track       - Track order status
PUT    /orders/:id/cancel      - Cancel order
GET    /orders/:id/history     - Order status history
```

#### Payments
```
POST   /payment/create-intent  - Create payment intent
POST   /payment/confirm        - Confirm payment
GET    /payment/history        - Payment history
POST   /payment/refund         - Request refund
```

#### Reviews
```
POST   /reviews/add            - Add review
GET    /reviews/food/:foodId   - Get food reviews
GET    /reviews/:id            - Get review details
PUT    /reviews/:id            - Update review
DELETE /reviews/:id            - Delete review
GET    /reviews/user/all       - Get user's reviews
```

#### Mobile User
```
GET    /mobile/cart            - Get mobile cart
POST   /mobile/cart/quick-add  - Quick add to cart
GET    /mobile/orders          - Recent orders
GET    /mobile/notifications   - User notifications
POST   /mobile/feedback        - Send app feedback
```

---

### Admin Routes (Admin Token Required)

#### Admin Dashboard
```
GET    /admin/dashboard        - Dashboard statistics
GET    /admin/orders           - All orders with filters
GET    /admin/users/analytics  - User analytics
GET    /admin/foods/analytics  - Food analytics
GET    /admin/export/report    - Export CSV report
```

#### Promo Management
```
POST   /promo/create           - Create promo code
GET    /promo/all              - Get all promo codes
PUT    /promo/:id              - Update promo code
DELETE /promo/:id              - Delete promo code
```

#### Contact Management
```
GET    /contact/messages       - Get all contact messages
GET    /contact/:id            - Get specific message
PATCH  /contact/:id/reply      - Reply to contact
PATCH  /contact/:id/status     - Update message status
DELETE /contact/:id            - Delete message
```

#### Food Management
```
POST   /food/create            - Create new food item
PUT    /food/:id               - Update food item
DELETE /food/:id               - Delete food item
```

---

## Common Request Examples

### 1. User Registration
```javascript
const registerUser = async () => {
  const response = await fetch('http://localhost:4000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'SecurePass123!',
      phone: '+1234567890'
    })
  });
  
  const data = await response.json();
  if (data.success) {
    localStorage.setItem('token', data.token);
  }
};
```

### 2. Get Foods with Filters
```javascript
const getFoods = async (category = 'all', page = 1) => {
  let url = 'http://localhost:4000/api/food/all?page=' + page;
  if (category !== 'all') {
    url += '&category=' + category;
  }
  
  const response = await fetch(url);
  return await response.json();
};
```

### 3. Add to Cart
```javascript
const addToCart = async (foodId, quantity = 1) => {
  const token = localStorage.getItem('token');
  const response = await fetch('http://localhost:4000/api/cart/add', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ foodId, quantity })
  });
  
  return await response.json();
};
```

### 4. Create Order
```javascript
const createOrder = async (deliveryAddress, paymentMethod) => {
  const token = localStorage.getItem('token');
  const response = await fetch('http://localhost:4000/api/orders/create', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      deliveryAddress,
      paymentMethod
    })
  });
  
  return await response.json();
};
```

### 5. Validate Promo Code
```javascript
const validatePromo = async (code, orderAmount) => {
  const response = await fetch('http://localhost:4000/api/promo/validate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, orderAmount })
  });
  
  return await response.json();
};
```

### 6. Get Home Page Data
```javascript
const getHomeData = async () => {
  const response = await fetch('http://localhost:4000/api/home/');
  return await response.json();
};
```

### 7. Mobile Search
```javascript
const mobileSearch = async (query) => {
  const response = await fetch(`http://localhost:4000/api/mobile/search?q=${query}&limit=10`);
  return await response.json();
};
```

### 8. Submit Contact Form
```javascript
const submitContact = async (contactData) => {
  const response = await fetch('http://localhost:4000/api/contact/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(contactData)
  });
  
  return await response.json();
};
```

---

## Response Format

All endpoints return JSON in this format:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* Response data */ }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errorType": "ValidationError",
  "statusCode": 400
}
```

### Paginated Response
```json
{
  "success": true,
  "count": 10,
  "total": 45,
  "page": 1,
  "pages": 5,
  "data": [/* Array of items */]
}
```

---

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success - Request completed |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing/invalid token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 409 | Conflict - Duplicate entry |
| 500 | Server Error - Internal error |

---

## Error Handling Tips

1. **Always check `success` flag** before using response data
2. **Handle 401 errors** by clearing token and redirecting to login
3. **Validate user input** before sending to API
4. **Show user-friendly error messages** from response.message
5. **Implement retry logic** for network failures
6. **Log errors** for debugging

---

## Common Issues & Solutions

### Issue: 401 Unauthorized
**Cause**: Token missing or invalid
**Solution**: 
```javascript
if (response.status === 401) {
  localStorage.removeItem('token');
  window.location.href = '/login';
}
```

### Issue: CORS Error
**Cause**: Frontend URL not whitelisted
**Solution**: Update CORS_ORIGIN in backend .env file

### Issue: Empty Response
**Cause**: Server error or timeout
**Solution**: Check server console for errors, verify database connection

### Issue: 404 Not Found
**Cause**: Wrong endpoint URL or method
**Solution**: Check [API_COMPLETE_GUIDE.md](./API_COMPLETE_GUIDE.md) for correct URL

---

## Frontend Architecture Recommendation

### Folder Structure
```
frontend/
├── src/
│   ├── api/
│   │   ├── authApi.js
│   │   ├── foodApi.js
│   │   ├── cartApi.js
│   │   ├── orderApi.js
│   │   ├── paymentApi.js
│   │   ├── userApi.js
│   │   ├── reviewApi.js
│   │   └── mobileApi.js
│   ├── components/
│   ├── pages/
│   ├── store/    (State management)
│   └── utils/
```

### API Service Example
```javascript
// api/foodApi.js
export const getFoods = (params) => {
  const url = new URL('http://localhost:4000/api/food/all');
  Object.keys(params).forEach(key => 
    url.searchParams.append(key, params[key])
  );
  return fetch(url).then(res => res.json());
};

export const getFoodById = (id) => {
  return fetch(`http://localhost:4000/api/food/${id}`)
    .then(res => res.json());
};
```

### Token Management
```javascript
// utils/auth.js
export const setToken = (token) => {
  localStorage.setItem('token', token);
};

export const getToken = () => {
  return localStorage.getItem('token');
};

export const getAuthHeader = () => {
  const token = getToken();
  return token ? { 'Authorization': `Bearer ${token}` } : {};
};

export const isAuthenticated = () => {
  return !!getToken();
};
```

---

## Performance Tips

1. **Use pagination** - Don't fetch all items at once
2. **Implement caching** - Cache home data, categories
3. **Lazy load images** - Use image URLs from API
4. **Debounce search** - Wait before making search requests
5. **Optimize cart** - Store cart locally, sync with server

---

## Testing Checklist

- [ ] Register and login flow works
- [ ] Foods load and display correctly
- [ ] Filters and search work
- [ ] Add/remove cart items works
- [ ] Create order flow completes
- [ ] Payment integration works
- [ ] User profile updates work
- [ ] Mobile menu loads optimized data
- [ ] Contact form submits successfully
- [ ] Error messages display correctly

---

## Support & Documentation

- Complete API Reference: [API_COMPLETE_GUIDE.md](./API_COMPLETE_GUIDE.md)
- Setup Instructions: [README.md](./README.md)
- Contact Backend Team for questions

**Happy coding!** 🚀
