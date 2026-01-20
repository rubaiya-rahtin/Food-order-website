import React, { useContext, useState } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'

const PlaceOrder = () => {
  const { getTotalCartAmount, user, cartItems, food_list, setCartItems, token } = useContext(StoreContext)
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderId, setOrderId] = useState(null)
  const [estimatedTime, setEstimatedTime] = useState(30)
  const [errors, setErrors] = useState({})
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
  })

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!formData.street.trim()) newErrors.street = 'Street address is required'
    if (!formData.city.trim()) newErrors.city = 'City is required'
    if (!formData.state.trim()) newErrors.state = 'State is required'
    if (!formData.zipcode.trim()) newErrors.zipcode = 'Zip code is required'
    if (!formData.country.trim()) newErrors.country = 'Country is required'
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\d{10,}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate form before submission
    if (!validateForm()) {
      alert('Please fill in all required fields correctly')
      return
    }
    
    setLoading(true)
    
    try {
      // Prepare items for order
      const items = food_list
        .filter(item => cartItems[item._id] && cartItems[item._id] > 0)
        .map(item => ({
          foodId: item._id,
          quantity: cartItems[item._id]
        }))

      if (items.length === 0) {
        alert('Cart is empty')
        setLoading(false)
        return
      }

      const orderData = {
        items,
        shippingAddress: formData,
        paymentMethod: 'stripe'
      }

      const response = await fetch('http://localhost:4000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify(orderData)
      })

      const data = await response.json()

      if (response.ok) {
        // Prepare payment data with complete order info
        const paymentData = {
          ...formData,
          items: data.order.items,
          totalAmount: data.order.totalAmount,
          deliveryFee: data.order.deliveryFee,
          finalAmount: data.order.finalAmount
        }

        // Navigate to payment page with order data
        navigate('/payment', {
          state: {
            orderData: paymentData,
            orderId: data.order._id
          }
        })
      } else {
        alert(data.message || 'Failed to create order')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error creating order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (orderPlaced) {
    return (
      <div className='order-confirmation'>
        <div className='confirmation-content'>
          <div className='success-icon'>✓</div>
          <h1>Order Placed Successfully!</h1>
          <p className='order-id'>Order ID: <strong>{orderId}</strong></p>
          
          <div className='order-details'>
            <h3>Delivery Information</h3>
            <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
            <p><strong>Address:</strong> {formData.street}, {formData.city}, {formData.state} {formData.zipcode}</p>
            <p><strong>Phone:</strong> {formData.phone}</p>
            <p><strong>Email:</strong> {formData.email}</p>
          </div>

          <div className='estimated-delivery'>
            <h3>Estimated Delivery Time</h3>
            <div className='delivery-timer'>
              <div className='timer-display'>
                <p className='time'>{estimatedTime} minutes</p>
                <p className='status'>Preparing your order</p>
              </div>
            </div>
          </div>

          <div className='order-status-tracker'>
            <h3>Order Status</h3>
            <div className='status-steps'>
              <div className='step active'>
                <div className='step-circle'>1</div>
                <p>Confirmed</p>
              </div>
              <div className='step'>
                <div className='step-circle'>2</div>
                <p>Preparing</p>
              </div>
              <div className='step'>
                <div className='step-circle'>3</div>
                <p>Ready</p>
              </div>
              <div className='step'>
                <div className='step-circle'>4</div>
                <p>Delivery</p>
              </div>
              <div className='step'>
                <div className='step-circle'>5</div>
                <p>Delivered</p>
              </div>
            </div>
          </div>

          <div className='confirmation-actions'>
            <button className='btn-track' onClick={() => navigate('/orders')}>Track Order</button>
            <button className='btn-continue' onClick={() => navigate('/')}>Continue Shopping</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form className='place-order' onSubmit={handleSubmit}>
      <div className="place-order-left">
        <p className='title'>Delivery Information</p>
        <div className="multi-fields">
          <div className="form-field">
            <input 
              type="text" 
              name='firstName' 
              onChange={handleChange} 
              value={formData.firstName} 
              placeholder='First name' 
              required 
              className={errors.firstName ? 'input-error' : ''}
            />
            {errors.firstName && <span className='error-message'>{errors.firstName}</span>}
          </div>
          <div className="form-field">
            <input 
              type="text" 
              name='lastName' 
              onChange={handleChange} 
              value={formData.lastName} 
              placeholder='Last name' 
              required 
              className={errors.lastName ? 'input-error' : ''}
            />
            {errors.lastName && <span className='error-message'>{errors.lastName}</span>}
          </div>
        </div>
        
        <div className="form-field">
          <input 
            type="email" 
            name='email' 
            onChange={handleChange} 
            value={formData.email} 
            placeholder='Email address' 
            required 
            className={errors.email ? 'input-error' : ''}
          />
          {errors.email && <span className='error-message'>{errors.email}</span>}
        </div>
        
        <div className="form-field">
          <input 
            type="text" 
            name='street' 
            onChange={handleChange} 
            value={formData.street} 
            placeholder='Street' 
            required 
            className={errors.street ? 'input-error' : ''}
          />
          {errors.street && <span className='error-message'>{errors.street}</span>}
        </div>
        
        <div className="multi-fields">
          <div className="form-field">
            <input 
              type="text" 
              name='city' 
              onChange={handleChange} 
              value={formData.city} 
              placeholder='City' 
              required 
              className={errors.city ? 'input-error' : ''}
            />
            {errors.city && <span className='error-message'>{errors.city}</span>}
          </div>
          <div className="form-field">
            <input 
              type="text" 
              name='state' 
              onChange={handleChange} 
              value={formData.state} 
              placeholder='State' 
              required 
              className={errors.state ? 'input-error' : ''}
            />
            {errors.state && <span className='error-message'>{errors.state}</span>}
          </div>
        </div>
        
        <div className="multi-fields">
          <div className="form-field">
            <input 
              type="text" 
              name='zipcode' 
              onChange={handleChange} 
              value={formData.zipcode} 
              placeholder='Zip code' 
              required 
              className={errors.zipcode ? 'input-error' : ''}
            />
            {errors.zipcode && <span className='error-message'>{errors.zipcode}</span>}
          </div>
          <div className="form-field">
            <input 
              type="text" 
              name='country' 
              onChange={handleChange} 
              value={formData.country} 
              placeholder='Country' 
              required 
              className={errors.country ? 'input-error' : ''}
            />
            {errors.country && <span className='error-message'>{errors.country}</span>}
          </div>
        </div>
        
        <div className="form-field">
          <input 
            type="tel" 
            name='phone' 
            onChange={handleChange} 
            value={formData.phone} 
            placeholder='Phone (10+ digits)' 
            required 
            className={errors.phone ? 'input-error' : ''}
          />
          {errors.phone && <span className='error-message'>{errors.phone}</span>}
        </div>
      </div>
      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${getTotalCartAmount().toFixed(2)}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>${getTotalCartAmount() === 0 ? 0 : (getTotalCartAmount() + 2).toFixed(2)}</b>
            </div>
          </div>
          <button type='submit' disabled={loading}>
            {loading ? 'PROCESSING...' : 'PROCEED TO PAYMENT'}
          </button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder
