import React, { useEffect, useState, useContext, useRef } from 'react'
import './Orders.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate, useLocation } from 'react-router-dom'

const Orders = () => {
  const { token, user } = useContext(StoreContext)
  const navigate = useNavigate()
  const location = useLocation()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showSuccess, setShowSuccess] = useState(false)
  const pollIntervalRef = useRef(null)

  useEffect(() => {
    if (!token) {
      navigate('/')
      return
    }

    // Check if coming from payment success
    if (location.state?.showSuccess) {
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 4000)
      // Clear the state
      navigate('/orders', { replace: true })
    }

    fetchOrders()

    // Poll for order updates every 5 seconds
    pollIntervalRef.current = setInterval(() => {
      fetchOrders()
    }, 5000)

    return () => {
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current)
    }
  }, [token, navigate])

  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/orders/my-orders', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      const data = await response.json()
      if (response.ok) {
        setOrders(data.orders || [])
      }
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    const colors = {
      pending: '#FFA726',
      confirmed: '#42A5F5',
      preparing: '#AB47BC',
      ready: '#66BB6A',
      'out-for-delivery': '#29B6F6',
      delivered: '#4CAF50',
      cancelled: '#EF5350'
    }
    return colors[status] || '#999'
  }

  const getStatusStep = (status) => {
    const steps = {
      pending: 1,
      confirmed: 2,
      preparing: 3,
      ready: 4,
      'out-for-delivery': 5,
      delivered: 6
    }
    return steps[status] || 1
  }

  const calculateDeliveryTime = (createdAt, estimatedTime) => {
    const orderTime = new Date(createdAt)
    const deliveryTime = new Date(orderTime.getTime() + estimatedTime * 60000)
    return deliveryTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  if (loading) {
    return <div className='orders-loading'>Loading your orders...</div>
  }

  if (orders.length === 0) {
    return (
      <div className='orders-empty'>
        <h2>No Orders Yet</h2>
        <p>You haven't placed any orders</p>
        <button onClick={() => navigate('/')}>Start Ordering</button>
      </div>
    )
  }

  return (
    <div className='orders-page'>
      {showSuccess && (
        <div className='payment-success-banner'>
          <div className='success-banner-content'>
            <span className='success-icon'>✓</span>
            <p>🎉 Payment successful! Your order has been placed and is being prepared.</p>
          </div>
        </div>
      )}
      <h1>📋 My Orders</h1>
      
      <div className='orders-container'>
        {orders.map((order) => (
          <div key={order._id} className='order-card'>
            <div className='order-header'>
              <div className='order-info'>
                <div className='order-title-row'>
                  <h3>Order #{order._id.slice(-6).toUpperCase()}</h3>
                  <span className='order-badge'>{order.items.length} Item{order.items.length !== 1 ? 's' : ''}</span>
                </div>
                <p className='order-date'>📅 {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
              <div className='order-amount-section'>
                <p className='amount'>💰 ${order.finalAmount.toFixed(2)}</p>
                <p 
                  className='order-status' 
                  style={{ background: getStatusColor(order.orderStatus) }}
                >
                  {order.orderStatus === 'preparing' ? '👨‍🍳 PREPARING' : order.orderStatus.toUpperCase()}
                </p>
              </div>
            </div>

            <div className='order-status-progress'>
              <div className='progress-bar'>
                <div 
                  className='progress-fill' 
                  style={{ width: `${(getStatusStep(order.orderStatus) / 6) * 100}%` }}
                ></div>
              </div>
              <div className='status-labels'>
                <div className={`status-step ${getStatusStep(order.orderStatus) >= 1 ? 'active' : ''}`}>
                  <span className='step-icon'>✓</span>
                  <span className='step-label'>Confirmed</span>
                </div>
                <div className={`status-step ${getStatusStep(order.orderStatus) >= 2 ? 'active' : ''}`}>
                  <span className='step-icon'>👨‍🍳</span>
                  <span className='step-label'>Preparing</span>
                </div>
                <div className={`status-step ${getStatusStep(order.orderStatus) >= 3 ? 'active' : ''}`}>
                  <span className='step-icon'>✓</span>
                  <span className='step-label'>Ready</span>
                </div>
                <div className={`status-step ${getStatusStep(order.orderStatus) >= 4 ? 'active' : ''}`}>
                  <span className='step-icon'>🚚</span>
                  <span className='step-label'>Delivery</span>
                </div>
                <div className={`status-step ${getStatusStep(order.orderStatus) >= 5 ? 'active' : ''}`}>
                  <span className='step-icon'>✓</span>
                  <span className='step-label'>Delivered</span>
                </div>
              </div>
            </div>

            <div className='order-delivery-time'>
              <p>
                ⏱️ <strong>Estimated Delivery:</strong> {calculateDeliveryTime(order.createdAt, order.estimatedDeliveryTime || 30)}
              </p>
            </div>

            <div className='order-items-summary'>
              <h4>🍔 Order Items ({order.items.length})</h4>
              <div className='items-summary-list'>
                {order.items.map((item, idx) => (
                  <div key={idx} className='item-summary-row'>
                    <div className='item-summary-info'>
                      <span className='item-summary-name'>{item.name}</span>
                      <span className='item-summary-qty'>Qty: {item.quantity}</span>
                    </div>
                    <span className='item-summary-price'>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className='order-summary-totals'>
              <div className='summary-row'>
                <span>Subtotal:</span>
                <span>${order.totalAmount.toFixed(2)}</span>
              </div>
              <div className='summary-row'>
                <span>Delivery Fee:</span>
                <span>${order.deliveryFee.toFixed(2)}</span>
              </div>
              <div className='summary-row total'>
                <span>Total:</span>
                <span>${order.finalAmount.toFixed(2)}</span>
              </div>
            </div>

            <div className='order-actions'>
              <button 
                className='btn-view'
                onClick={() => setSelectedOrder(selectedOrder === order._id ? null : order._id)}
              >
                {selectedOrder === order._id ? '▲ Hide Details' : '▼ View Details'}
              </button>
              {order.orderStatus === 'delivered' && (
                <button className='btn-reorder' onClick={() => navigate('/')}>
                  🔄 Reorder
                </button>
              )}
            </div>

            {selectedOrder === order._id && (
              <div className='order-details-expanded'>
                <div className='expanded-section'>
                  <h4>📍 Delivery Address</h4>
                  <div className='address-info'>
                    <p className='address-name'>{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
                    <p>{order.shippingAddress.street}</p>
                    <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipcode}</p>
                    <p>{order.shippingAddress.country}</p>
                    <p className='contact-info'>📞 {order.shippingAddress.phone}</p>
                    <p className='contact-info'>✉️ {order.shippingAddress.email}</p>
                  </div>
                </div>

                <div className='expanded-section'>
                  <h4>🍽️ Detailed Items</h4>
                  <div className='order-items-detailed'>
                    {order.items.map((item, idx) => (
                      <div key={idx} className='item-detail'>
                        <div className='item-detail-info'>
                          <span className='item-detail-name'>{item.name}</span>
                          <span className='item-detail-qty'>Quantity: {item.quantity}</span>
                        </div>
                        <div className='item-detail-price'>
                          <span className='item-unit'>₹{(item.price || 0).toFixed(2)}</span>
                          <span className='item-total'>= ${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className='expanded-section'>
                  <h4>💳 Payment Summary</h4>
                  <div className='order-total-detail'>
                    <div className='total-row'>
                      <span>Subtotal:</span>
                      <span>${order.totalAmount.toFixed(2)}</span>
                    </div>
                    <div className='total-row'>
                      <span>Delivery Fee:</span>
                      <span>${order.deliveryFee.toFixed(2)}</span>
                    </div>
                    <div className='total-row total'>
                      <span>Total Amount:</span>
                      <span>${order.finalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {order.orderStatus === 'delivered' && (
                  <div className='order-completed'>
                    <p className='completion-message'>✓ Your order has been delivered successfully!</p>
                  </div>
                )}
                
                {order.orderStatus !== 'delivered' && order.orderStatus !== 'cancelled' && (
                  <div className='order-processing'>
                    <p className='processing-message'>⏳ Your order is {order.orderStatus}...</p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders
