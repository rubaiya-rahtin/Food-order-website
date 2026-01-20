# Complete Code Examples & Usage Guide

## 📋 Table of Contents
1. [Frontend Page Examples](#frontend-page-examples)
2. [Backend Endpoint Examples](#backend-endpoint-examples)
3. [Context Usage](#context-usage)
4. [Component Integration](#component-integration)
5. [API Calls](#api-calls)
6. [Form Validation](#form-validation)

---

## Frontend Page Examples

### 1. Menu Page Usage

**Importing and Using the Menu Page:**
```jsx
// In App.jsx
import Menu from "./pages/Menu/Menu";

function App() {
  return (
    <Routes>
      <Route path="/menu" element={<Menu />} />
    </Routes>
  );
}
```

**Accessing Menu Features:**
```jsx
// Navigate to menu
<Link to="/menu">View Full Menu</Link>

// The page provides:
// - All food items from context
// - Category filtering
// - Add to cart functionality
// - Responsive grid layout
```

**Menu Component Features:**
```jsx
// Category filtering
const [category, setCategory] = useState("All");

// Filter food by category
food_list.filter(item => 
  category === "All" || item.category === category
)

// Display food items
<FoodItem
  id={item._id}
  name={item.name}
  description={item.description}
  price={item.price}
  image={item.image}
/>
```

---

### 2. Cart Page Usage

**Basic Cart Display:**
```jsx
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'

function Cart() {
  const { 
    cartItems,      // { item_id: quantity, ... }
    food_list,      // Array of all foods
    addToCart,      // Function to add item
    removeFromCart, // Function to remove item
    getTotalCartAmount, // Function for total
    token          // User auth token
  } = useContext(StoreContext)

  return (
    <div>
      {/* Display cart items */}
      {food_list.map(item => {
        if (cartItems[item._id] > 0) {
          return (
            <div key={item._id}>
              <img src={item.image} />
              <p>{item.name}</p>
              <p>${item.price}</p>
              
              {/* Quantity controls */}
              <button onClick={() => removeFromCart(item._id)}>-</button>
              <p>{cartItems[item._id]}</p>
              <button onClick={() => addToCart(item._id)}>+</button>
              
              {/* Total for this item */}
              <p>${item.price * cartItems[item._id]}</p>
            </div>
          )
        }
      })}
      
      {/* Cart totals */}
      <p>Subtotal: ${getTotalCartAmount()}</p>
      <p>Delivery Fee: ${getTotalCartAmount() === 0 ? 0 : 2}</p>
      <p>Total: ${getTotalCartAmount() + 2}</p>
      
      {/* Checkout */}
      {token ? (
        <button onClick={() => navigate('/order')}>
          Proceed to Checkout
        </button>
      ) : (
        <button onClick={() => setShowLogin(true)}>
          Sign In to Checkout
        </button>
      )}
    </div>
  )
}
```

**Empty Cart State:**
```jsx
if (Object.keys(cartItems).filter(id => cartItems[id] > 0).length === 0) {
  return (
    <div className='cart-empty'>
      <h2>Your cart is empty</h2>
      <p>Add some delicious items to get started</p>
      <button onClick={() => navigate('/')}>
        Continue Shopping
      </button>
    </div>
  )
}
```

---

### 3. Contact Us Page Usage

**Form Submission Example:**
```jsx
const [formData, setFormData] = useState({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  type: 'general'
})

const handleSubmit = async (e) => {
  e.preventDefault()
  
  // Validate
  if (!formData.name || formData.name.length < 2) {
    setError('Name must be at least 2 characters')
    return
  }
  
  if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    setError('Please provide a valid email')
    return
  }
  
  if (!formData.message || formData.message.length < 10) {
    setError('Message must be at least 10 characters')
    return
  }
  
  setLoading(true)
  
  try {
    const response = await fetch('http://localhost:4000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    })
    
    const data = await response.json()
    
    if (response.ok) {
      setSubmitted(true)
      setFormData({ /* reset form */ })
      setTimeout(() => setSubmitted(false), 5000)
    } else {
      setError(data.message)
    }
  } catch (error) {
    setError('An error occurred. Please try again.')
  } finally {
    setLoading(false)
  }
}
```

**Form Input Handling:**
```jsx
const handleChange = (e) => {
  const { name, value } = e.target
  setFormData(prev => ({
    ...prev,
    [name]: value
  }))
}

return (
  <input
    type='text'
    name='name'
    value={formData.name}
    onChange={handleChange}
    placeholder='Your name'
  />
)
```

---

## Backend Endpoint Examples

### 1. Contact Form Submission

**API Request:**
```javascript
fetch('http://localhost:4000/api/contact', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1234567890',
    subject: 'Menu Inquiry',
    message: 'I would like to know more about your vegan options.',
    type: 'general'
  })
})
.then(res => res.json())
.then(data => console.log(data))
.catch(error => console.error(error))
```

**API Response (Success):**
```json
{
  "success": true,
  "message": "Your message has been sent successfully. We will get back to you soon.",
  "contactId": "507f1f77bcf86cd799439011"
}
```

**API Response (Error):**
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

### 2. Get Contact Messages (Admin)

**API Request:**
```javascript
fetch('http://localhost:4000/api/contact/messages?page=1&limit=10&status=new', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer YOUR_TOKEN_HERE',
    'Content-Type': 'application/json'
  }
})
.then(res => res.json())
.then(data => console.log(data))
```

**API Response:**
```json
{
  "success": true,
  "messages": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "subject": "Menu Inquiry",
      "message": "I would like to know more...",
      "type": "general",
      "status": "new",
      "priority": "medium",
      "createdAt": "2026-01-19T10:30:00Z"
    }
  ],
  "total": 45,
  "pages": 5,
  "currentPage": 1
}
```

### 3. Get Cart

**API Request:**
```javascript
fetch('http://localhost:4000/api/cart', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer YOUR_TOKEN_HERE'
  }
})
.then(res => res.json())
.then(data => console.log(data))
```

**API Response:**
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
          "image": "https://example.com/pizza.jpg",
          "category": "Pizza"
        },
        "quantity": 2
      }
    ],
    "totalPrice": 25.98,
    "createdAt": "2026-01-19T10:00:00Z",
    "updatedAt": "2026-01-19T10:30:00Z"
  }
}
```

### 4. Add to Cart

**API Request:**
```javascript
fetch('http://localhost:4000/api/cart/add', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_TOKEN_HERE',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    foodId: "507f1f77bcf86cd799439014",
    quantity: 2
  })
})
.then(res => res.json())
.then(data => console.log(data))
```

### 5. Remove from Cart

**API Request:**
```javascript
fetch('http://localhost:4000/api/cart/remove', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_TOKEN_HERE',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    foodId: "507f1f77bcf86cd799439014"
  })
})
.then(res => res.json())
.then(data => console.log(data))
```

---

## Context Usage

### StoreContext Setup

**Context Provider (StoreContext.jsx):**
```jsx
import { createContext, useState } from "react";
import { food_list } from "../assets/assets";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  // State
  const [cartItems, setCartItems] = useState({});
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);

  // Cart functions
  const addToCart = (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ 
        ...prev, 
        [itemId]: prev[itemId] + 1 
      }));
    }
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({ 
      ...prev, 
      [itemId]: prev[itemId] - 1 
    }));
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = food_list.find(
          (product) => product._id === item
        );
        totalAmount += itemInfo.price * cartItems[item];
      }
    }
    return totalAmount;
  };

  const getTotalCartItems = () => {
    let totalItems = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        totalItems += cartItems[item];
      }
    }
    return totalItems;
  };

  // Context value
  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    getTotalCartItems,
    token,
    setToken,
    user,
    setUser,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
```

**Using Context in Components:**
```jsx
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'

function MyComponent() {
  const { 
    food_list, 
    cartItems, 
    addToCart, 
    getTotalCartAmount 
  } = useContext(StoreContext)

  return (
    <div>
      <p>Total: ${getTotalCartAmount()}</p>
    </div>
  )
}
```

---

## Component Integration

### Navbar Integration

**Updated Navbar Links:**
```jsx
import { Link } from 'react-router-dom'

function Navbar() {
  const [menu, setMenu] = useState("home")

  const handleMenuClick = (item) => {
    setMenu(item)
  }

  return (
    <ul className="navbar-menu">
      <li 
        onClick={() => handleMenuClick("home")} 
        className={menu === "home" ? "active" : ""}
      >
        <Link to="/">Home</Link>
      </li>
      
      <li 
        onClick={() => handleMenuClick("menu")} 
        className={menu === "menu" ? "active" : ""}
      >
        <Link to="/menu">Menu</Link>
      </li>
      
      <li 
        onClick={() => handleMenuClick("contact-us")} 
        className={menu === "contact-us" ? "active" : ""}
      >
        <Link to="/contact">Contact Us</Link>
      </li>
    </ul>
  )
}
```

### FoodItem Integration

**Using FoodItem in Menu:**
```jsx
{food_list
  .filter(item => category === "All" || item.category === category)
  .map((item, index) => (
    <FoodItem
      key={index}
      id={item._id}
      name={item.name}
      description={item.description}
      price={item.price}
      image={item.image}
    />
  ))
}
```

---

## API Calls

### Custom Hook for API Calls

**Creating a Custom Hook:**
```jsx
import { useState } from 'react'

function useApi(url, method = 'GET') {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const call = async (body = null, headers = {}) => {
    setLoading(true)
    setError(null)

    try {
      const options = {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...headers
        }
      }

      if (body) {
        options.body = JSON.stringify(body)
      }

      const response = await fetch(url, options)
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'API Error')
      }

      setData(result)
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  return { data, loading, error, call }
}

// Usage
const { data, loading, error, call } = useApi(
  'http://localhost:4000/api/contact',
  'POST'
)

const handleSubmit = async (formData) => {
  try {
    await call(formData)
    console.log('Success!')
  } catch (err) {
    console.error('Error:', err)
  }
}
```

### Async/Await Pattern

```jsx
async function submitContact(formData) {
  try {
    const response = await fetch(
      'http://localhost:4000/api/contact',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      }
    )

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error:', error)
    throw error
  }
}
```

---

## Form Validation

### Basic Validation

```jsx
const validateContactForm = (formData) => {
  const errors = {}

  // Name validation
  if (!formData.name || formData.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!formData.email || !emailRegex.test(formData.email)) {
    errors.email = 'Please provide a valid email'
  }

  // Subject validation
  if (!formData.subject || formData.subject.trim().length === 0) {
    errors.subject = 'Subject is required'
  }

  // Message validation
  if (!formData.message || formData.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters'
  }

  if (formData.message.trim().length > 1000) {
    errors.message = 'Message cannot exceed 1000 characters'
  }

  return errors
}

// Usage
const errors = validateContactForm(formData)
if (Object.keys(errors).length > 0) {
  setError(Object.values(errors)[0])
  return
}
```

### Real-time Validation

```jsx
const [formErrors, setFormErrors] = useState({})

const handleChange = (e) => {
  const { name, value } = e.target
  setFormData(prev => ({ ...prev, [name]: value }))

  // Validate field
  if (name === 'email') {
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    setFormErrors(prev => ({
      ...prev,
      email: isValid ? '' : 'Invalid email'
    }))
  }

  if (name === 'message') {
    if (value.length < 10) {
      setFormErrors(prev => ({
        ...prev,
        message: 'Minimum 10 characters'
      }))
    } else if (value.length > 1000) {
      setFormErrors(prev => ({
        ...prev,
        message: 'Maximum 1000 characters'
      }))
    } else {
      setFormErrors(prev => ({
        ...prev,
        message: ''
      }))
    }
  }
}
```

---

## Complete Working Example

### Full Contact Page Component

```jsx
import React, { useState } from 'react'
import './ContactUs.css'

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    type: 'general'
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  const validateForm = () => {
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setError('Name must be at least 2 characters')
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      setError('Please provide a valid email')
      return false
    }

    if (!formData.subject.trim()) {
      setError('Subject is required')
      return false
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setError('Message must be at least 10 characters')
      return false
    }

    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)
    setError('')

    try {
      const response = await fetch('http://localhost:4000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitted(true)
        setFormData({
          name: '', email: '', phone: '',
          subject: '', message: '', type: 'general'
        })
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        setError(data.message || 'Failed to send message')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='contact-us-page'>
      <h1>Contact Us</h1>

      {submitted && <div className='success'>Message sent!</div>}
      {error && <div className='error'>{error}</div>}

      <form onSubmit={handleSubmit}>
        <input
          type='text'
          name='name'
          value={formData.name}
          onChange={handleChange}
          placeholder='Name'
        />

        <input
          type='email'
          name='email'
          value={formData.email}
          onChange={handleChange}
          placeholder='Email'
        />

        <input
          type='text'
          name='subject'
          value={formData.subject}
          onChange={handleChange}
          placeholder='Subject'
        />

        <textarea
          name='message'
          value={formData.message}
          onChange={handleChange}
          placeholder='Message'
          rows='6'
        />

        <p>{formData.message.length}/1000</p>

        <button type='submit' disabled={loading}>
          {loading ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  )
}

export default ContactUs
```

---

## Quick Copy-Paste Examples

### Import StoreContext
```jsx
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'

const { food_list, cartItems, addToCart } = useContext(StoreContext)
```

### Fetch with Error Handling
```jsx
try {
  const res = await fetch(URL, { method, headers, body })
  if (!res.ok) throw new Error('API Error')
  const data = await res.json()
} catch (error) {
  console.error(error)
}
```

### Form State Setup
```jsx
const [formData, setFormData] = useState({
  name: '', email: '', message: ''
})

const handleChange = (e) => {
  const { name, value } = e.target
  setFormData(prev => ({ ...prev, [name]: value }))
}
```

---

## Debugging Tips

### Check Cart Items
```jsx
console.log('Cart Items:', cartItems)
console.log('Total: $' + getTotalCartAmount())
```

### Check Form Data
```jsx
console.log('Form Data:', formData)
console.log('Errors:', formErrors)
```

### Check API Response
```jsx
const response = await fetch(url, options)
console.log('Status:', response.status)
console.log('Response:', await response.json())
```

### Check Context
```jsx
console.log('Store Context:', {
  food_list,
  cartItems,
  token,
  user
})
```

---

**Last Updated:** January 19, 2026
**Version:** 1.0
