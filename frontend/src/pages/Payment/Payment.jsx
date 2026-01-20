import React, { useContext, useState, useEffect } from 'react'
import './Payment.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate, useLocation } from 'react-router-dom'
import { loadStripe } from "@stripe/stripe-js"
import { CardElement, Elements, useStripe, useElements } from '@stripe/react-stripe-js'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const PaymentForm = ({ orderData, orderId, onSuccess }) => {
  const stripe = useStripe()
  const elements = useElements()
  const navigate = useNavigate()
  const { token } = useContext(StoreContext)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [cardComplete, setCardComplete] = useState(false)

  const handleCardChange = (event) => {
    setCardComplete(event.complete)
    setError(event.error ? event.error.message : null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!stripe || !elements || !cardComplete) {
      setError('Please complete card details')
      return
    }

    setLoading(true)
    
    try {
      // Create payment intent on backend
      const intentResponse = await fetch('http://localhost:4000/api/payment/create-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          amount: orderData.finalAmount,
          currency: 'usd',
          orderId: orderId
        })
      })

      const intentData = await intentResponse.json()

      if (!intentData.success) {
        throw new Error(intentData.message)
      }

      // Confirm payment with Stripe
      const result = await stripe.confirmCardPayment(intentData.clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            name: `${orderData.firstName} ${orderData.lastName}`,
            email: orderData.email,
            address: {
              line1: orderData.street,
              city: orderData.city,
              state: orderData.state,
              postal_code: orderData.zipcode,
              country: 'US'
            }
          }
        }
      })

      if (result.error) {
        throw new Error(result.error.message)
      }

      if (result.paymentIntent && result.paymentIntent.status === 'succeeded') {
        // Confirm payment on backend
        const confirmResponse = await fetch('http://localhost:4000/api/payment/confirm', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            paymentIntentId: result.paymentIntent.id,
            orderId: orderId
          })
        })

        const confirmData = await confirmResponse.json()

        if (confirmData.success) {
          onSuccess(orderId)
        } else {
          throw new Error(confirmData.message)
        }
      }
    } catch (err) {
      console.error('Payment error:', err)
      setError(err.message || 'Payment failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="payment-form">
      <div className="payment-card-element">
        <label>Card Details</label>
        <CardElement onChange={handleCardChange} />
      </div>
      
      {error && <div className="payment-error">{error}</div>}
      
      <button 
        type="submit" 
        disabled={loading || !cardComplete}
        className="payment-submit-btn"
      >
        {loading ? 'PROCESSING PAYMENT...' : `PAY $${orderData.finalAmount.toFixed(2)}`}
      </button>
    </form>
  )
}

const Payment = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { token, getTotalCartAmount } = useContext(StoreContext)
  const [orderData, setOrderData] = useState(null)
  const [orderId, setOrderId] = useState(null)
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  useEffect(() => {
    if (!token) {
      navigate('/')
      return
    }

    const state = location.state
    if (!state || !state.orderData || !state.orderId) {
      navigate('/order')
      return
    }

    setOrderData(state.orderData)
    setOrderId(state.orderId)
  }, [token, navigate, location])

  const handlePaymentSuccess = (orderId) => {
    setPaymentSuccess(true)
    setTimeout(() => {
      navigate('/orders', { 
        state: { 
          newOrderId: orderId,
          showSuccess: true 
        }
      })
    }, 2000)
  }

  if (!orderData || !orderId) {
    return <div className='payment-loading'>Loading payment details...</div>
  }

  if (paymentSuccess) {
    return (
      <div className='payment-success'>
        <div className='success-content'>
          <div className='success-icon'>✓</div>
          <h1>Payment Successful!</h1>
          <p>Your order has been confirmed and payment processed.</p>
          <p className='redirect-text'>Redirecting to your orders...</p>
        </div>
      </div>
    )
  }

  return (
    <div className='payment-container'>
      <div className='payment-left'>
        <div className='payment-order-summary'>
          <h2>📦 Order Summary</h2>
          <div className='order-items-list'>
            {orderData.items && orderData.items.length > 0 ? (
              orderData.items.map((item, index) => (
                <div key={index} className='order-item-row'>
                  <div className='item-info'>
                    <div className='item-header'>
                      <p className='item-name'>{item.name || 'Food Item'}</p>
                      <span className='item-qty-badge'>{item.quantity}</span>
                    </div>
                    <p className='item-description'>{item.description || ''}</p>
                    <p className='item-unit-price'>₹{(item.price || 0).toFixed(2)} each</p>
                  </div>
                  <div className='item-total'>
                    <p className='item-price'>₹{((item.price || 0) * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className='no-items'>No items in order</p>
            )}
          </div>
          <hr className='summary-divider' />
          
          <div className='order-totals-section'>
            <div className='order-total-row'>
              <p>Subtotal</p>
              <p>${orderData.totalAmount?.toFixed(2) || '0.00'}</p>
            </div>
            <div className='order-total-row'>
              <p>Delivery Fee</p>
              <p className='delivery-fee'>${orderData.deliveryFee?.toFixed(2) || '0.00'}</p>
            </div>
            <hr className='summary-divider' />
            <div className='order-total-row final'>
              <b>Total Amount</b>
              <b className='final-amount'>${orderData.finalAmount?.toFixed(2) || '0.00'}</b>
            </div>
          </div>

          <div className='items-count'>
            <p>📍 {orderData.items?.length || 0} item(s) • Estimated delivery in 30-45 mins</p>
          </div>
        </div>

        <div className='delivery-info-summary'>
          <h3>🚚 Delivery Address</h3>
          <div className='address-details'>
            <p className='address-name'>{orderData.firstName} {orderData.lastName}</p>
            <p className='address-street'>{orderData.street}</p>
            <p className='address-city'>{orderData.city}, {orderData.state} {orderData.zipcode}</p>
            <p className='address-country'>{orderData.country}</p>
            <p className='address-phone'>📞 {orderData.phone}</p>
            <p className='address-email'>✉️ {orderData.email}</p>
          </div>
        </div>
      </div>

      <div className='payment-right'>
        <div className='payment-card-container'>
          <h2>💳 Complete Payment</h2>
          
          <div className='customer-email-section'>
            <p className='email-label'>Payment Email:</p>
            <p className='customer-email'>{orderData.email}</p>
          </div>

          <div className='payment-instructions'>
            <p className='instruction-title'>✏️ Please enter your card details below:</p>
            <div className='test-card-info'>
              <p className='test-card-label'><strong>🧪 TEST CARD INFO:</strong></p>
              <div className='test-card-details'>
                <div className='test-detail-row'>
                  <span className='test-label'>Card Number:</span>
                  <span className='test-value'>4242 4242 4242 4242</span>
                </div>
                <div className='test-detail-row'>
                  <span className='test-label'>Expiry Date:</span>
                  <span className='test-value'>Any future date (e.g., 12/25)</span>
                </div>
                <div className='test-detail-row'>
                  <span className='test-label'>CVC:</span>
                  <span className='test-value'>Any 3 digits (e.g., 123)</span>
                </div>
              </div>
            </div>
          </div>

          <div className='payment-form-container'>
            <Elements stripe={stripePromise}>
              <PaymentForm 
                orderData={orderData} 
                orderId={orderId}
                onSuccess={handlePaymentSuccess}
              />
            </Elements>
          </div>

          <div className='payment-methods'>
            <p className='methods-title'>💰 Other Payment Options:</p>
            <button 
              type='button' 
              className='btn-payment-method'
              onClick={() => navigate('/orders', { state: { orderId: orderId } })}
            >
              💵 Pay with Cash on Delivery
            </button>
          </div>

          <p className='payment-security'>
            🔒 Your payment information is secure and encrypted with SSL
          </p>

          <div className='payment-features'>
            <div className='feature'>
              <span className='feature-icon'>✓</span>
              <span>PCI-DSS Compliant</span>
            </div>
            <div className='feature'>
              <span className='feature-icon'>✓</span>
              <span>256-bit Encryption</span>
            </div>
            <div className='feature'>
              <span className='feature-icon'>✓</span>
              <span>Instant Confirmation</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Payment
