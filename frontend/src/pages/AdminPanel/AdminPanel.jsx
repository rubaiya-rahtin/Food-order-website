import React, { useState, useEffect, useContext } from 'react'
import './AdminPanel.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'

const AdminPanel = () => {
  const navigate = useNavigate()
  const { token } = useContext(StoreContext)
  const [activeTab, setActiveTab] = useState('orders')
  const [orders, setOrders] = useState([])
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [updatingStatus, setUpdatingStatus] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  // Admin check
  useEffect(() => {
    if (!token) {
      navigate('/login')
    }
    // Additional check for admin role should be done via backend
  }, [token, navigate])

  // Fetch orders
  useEffect(() => {
    if (activeTab === 'orders') {
      fetchOrders()
    }
  }, [activeTab])

  // Fetch foods
  useEffect(() => {
    if (activeTab === 'foods') {
      fetchFoods()
    }
  }, [activeTab])

  const fetchOrders = async () => {
    setLoading(true)
    try {
      const response = await fetch('http://localhost:4000/api/orders', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      const data = await response.json()
      if (data.success) {
        setOrders(data.orders || [])
      }
    } catch (error) {
      console.error('Error fetching orders:', error)
      alert('Failed to fetch orders')
    } finally {
      setLoading(false)
    }
  }

  const fetchFoods = async () => {
    setLoading(true)
    try {
      const response = await fetch('http://localhost:4000/api/foods')
      const data = await response.json()
      if (data.success) {
        setFoods(data.foods || [])
      }
    } catch (error) {
      console.error('Error fetching foods:', error)
      alert('Failed to fetch foods')
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingStatus(orderId)
    try {
      const response = await fetch(`http://localhost:4000/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ orderStatus: newStatus })
      })

      const data = await response.json()
      if (data.success) {
        // Update local state
        setOrders(orders.map(order =>
          order._id === orderId
            ? { ...order, orderStatus: newStatus }
            : order
        ))
        alert('Order status updated successfully!')
      } else {
        alert(data.message || 'Failed to update order status')
      }
    } catch (error) {
      console.error('Error updating status:', error)
      alert('Error updating order status')
    } finally {
      setUpdatingStatus(null)
    }
  }

  const handleDeleteFood = async (foodId) => {
    setLoading(true)
    try {
      const response = await fetch(`http://localhost:4000/api/foods/${foodId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      const data = await response.json()
      if (data.success) {
        setFoods(foods.filter(food => food._id !== foodId))
        setDeleteConfirm(null)
        alert('Food item deleted successfully!')
      } else {
        alert(data.message || 'Failed to delete food')
      }
    } catch (error) {
      console.error('Error deleting food:', error)
      alert('Error deleting food item')
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadgeClass = (status) => {
    const classes = {
      'pending': 'badge-pending',
      'confirmed': 'badge-confirmed',
      'preparing': 'badge-preparing',
      'ready': 'badge-ready',
      'out-for-delivery': 'badge-delivery',
      'delivered': 'badge-delivered',
      'cancelled': 'badge-cancelled'
    }
    return classes[status] || 'badge-default'
  }

  return (
    <div className='admin-panel'>
      <div className='admin-header'>
        <h1>Admin Dashboard</h1>
        <button className='btn-logout' onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>

      <div className='admin-tabs'>
        <button
          className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          📋 Manage Orders
        </button>
        <button
          className={`tab-btn ${activeTab === 'foods' ? 'active' : ''}`}
          onClick={() => setActiveTab('foods')}
        >
          🍕 Manage Foods
        </button>
      </div>

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div className='admin-content'>
          <div className='section-header'>
            <div>
              <h2>📋 All Orders</h2>
              <p className='section-description'>Manage and track all customer orders</p>
            </div>
            <p className='count-badge'>{orders.length} orders</p>
          </div>

          {loading ? (
            <div className='loading'>⏳ Loading orders...</div>
          ) : orders.length === 0 ? (
            <div className='empty-state'>
              <p>📭 No orders yet</p>
            </div>
          ) : (
            <div className='orders-table-container'>
              <table className='orders-table'>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id} className={selectedOrder === order._id ? 'selected' : ''}>
                      <td>
                        <span className='order-id'>#{order._id.slice(-6).toUpperCase()}</span>
                      </td>
                      <td>
                        <div className='customer-info'>
                          <p className='customer-name'>
                            {order.shippingAddress?.firstName} {order.shippingAddress?.lastName}
                          </p>
                          <p className='customer-phone'>📞 {order.shippingAddress?.phone}</p>
                        </div>
                      </td>
                      <td>
                        <span className='items-count'>🍔 {order.items.length} item{order.items.length !== 1 ? 's' : ''}</span>
                      </td>
                      <td>
                        <span className='amount'>💰 ${order.finalAmount.toFixed(2)}</span>
                      </td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(order.orderStatus)}`}>
                          {order.orderStatus === 'preparing' ? '👨‍🍳 ' : ''}
                          {order.orderStatus === 'out-for-delivery' ? '🚚 ' : ''}
                          {order.orderStatus === 'delivered' ? '✓ ' : ''}
                          {order.orderStatus.replace('-', ' ').toUpperCase()}
                        </span>
                      </td>
                      <td className='date-cell'>
                        📅 {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td>
                        <button
                          className={`btn-view ${selectedOrder === order._id ? 'active' : ''}`}
                          onClick={() => setSelectedOrder(selectedOrder === order._id ? null : order._id)}
                        >
                          {selectedOrder === order._id ? '▲ Hide' : '▼ View'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Order Details Expander */}
          {selectedOrder && (
            <div className='order-details-panel'>
              {orders.map((order) => 
                order._id === selectedOrder && (
                  <div key={order._id} className='order-detail'>
                    <div className='detail-header'>
                      <h3>📦 Order Details - #{order._id.slice(-6).toUpperCase()}</h3>
                      <span className={`order-status-badge ${getStatusBadgeClass(order.orderStatus)}`}>
                        {order.orderStatus === 'preparing' ? '👨‍🍳 ' : ''}
                        {order.orderStatus === 'out-for-delivery' ? '🚚 ' : ''}
                        {order.orderStatus === 'delivered' ? '✓ ' : ''}
                        {order.orderStatus.replace('-', ' ').toUpperCase()}
                      </span>
                    </div>

                    <div className='details-grid'>
                      <div className='detail-section'>
                        <h4>📍 Delivery Address</h4>
                        <div className='address-block'>
                          <p className='address-name'><strong>{order.shippingAddress?.firstName} {order.shippingAddress?.lastName}</strong></p>
                          <p>{order.shippingAddress?.street}</p>
                          <p>{order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zipcode}</p>
                          <p>{order.shippingAddress?.country}</p>
                          <p className='contact-detail'>📞 {order.shippingAddress?.phone}</p>
                          <p className='contact-detail'>✉️ {order.shippingAddress?.email}</p>
                        </div>
                      </div>

                      <div className='detail-section'>
                        <h4>🍽️ Order Items</h4>
                        <div className='items-list'>
                          {order.items.map((item, idx) => (
                            <div key={idx} className='item-detail-row'>
                              <div className='item-info'>
                                <span className='item-name'>{item.name}</span>
                                <span className='item-qty'>Qty: {item.quantity}</span>
                              </div>
                              <div className='item-pricing'>
                                <span className='item-unit'>₹{(item.price || 0).toFixed(2)}</span>
                                <span className='item-price'>${((item.price || 0) * item.quantity).toFixed(2)}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className='detail-section'>
                        <h4>💳 Order Summary</h4>
                        <div className='summary-block'>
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
                      </div>

                      <div className='detail-section'>
                        <h4>🔄 Update Status</h4>
                        <div className='status-selector'>
                          <div className='status-options'>
                            {['pending', 'confirmed', 'preparing', 'ready', 'out-for-delivery', 'delivered', 'cancelled'].map((status) => (
                              <button
                                key={status}
                                className={`status-btn ${order.orderStatus === status ? 'active' : ''}`}
                                onClick={() => handleStatusChange(order._id, status)}
                                disabled={updatingStatus === order._id}
                                title={`Change to ${status}`}
                              >
                                {status === 'pending' && '⏳'}
                                {status === 'confirmed' && '✓'}
                                {status === 'preparing' && '👨‍🍳'}
                                {status === 'ready' && '✓'}
                                {status === 'out-for-delivery' && '🚚'}
                                {status === 'delivered' && '✓'}
                                {status === 'cancelled' && '✗'}
                                <span>{status.replace('-', ' ')}</span>
                              </button>
                            ))}
                          </div>
                          <p className='status-help'>
                            Current Status: <strong>{order.orderStatus.replace('-', ' ').toUpperCase()}</strong>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className='order-meta'>
                      <p>📅 Order Date: {new Date(order.createdAt).toLocaleString()}</p>
                      {order.estimatedDeliveryTime && <p>⏱️ Estimated Delivery: {order.estimatedDeliveryTime} mins</p>}
                    </div>

                    <button
                      className='btn-close-detail'
                      onClick={() => setSelectedOrder(null)}
                    >
                      ✕ Close Details
                    </button>
                  </div>
                )
              )}
            </div>
          )}
        </div>
      )}

      {/* Foods Tab */}
      {activeTab === 'foods' && (
        <div className='admin-content'>
          <div className='section-header'>
            <h2>All Food Items</h2>
            <p className='count-badge'>{foods.length} items</p>
          </div>

          {loading ? (
            <div className='loading'>Loading food items...</div>
          ) : foods.length === 0 ? (
            <div className='empty-state'>
              <p>No food items found</p>
            </div>
          ) : (
            <div className='foods-grid'>
              {foods.map((food) => (
                <div key={food._id} className='food-card'>
                  <div className='food-image'>
                    <img src={food.image} alt={food.name} />
                  </div>
                  <div className='food-info'>
                    <h4>{food.name}</h4>
                    <p className='food-category'>{food.category}</p>
                    <p className='food-description'>{food.description.substring(0, 60)}...</p>
                    <div className='food-details'>
                      <span className='food-price'>${food.price}</span>
                      {food.rating && <span className='food-rating'>⭐ {food.rating}</span>}
                    </div>
                  </div>
                  <div className='food-actions'>
                    <button className='btn-edit'>Edit</button>
                    <button
                      className='btn-delete'
                      onClick={() => setDeleteConfirm(food._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Delete Confirmation Modal */}
          {deleteConfirm && (
            <div className='delete-modal-overlay'>
              <div className='delete-modal'>
                <div className='delete-modal-header'>
                  <h3>⚠️ Delete Food Item</h3>
                </div>
                <div className='delete-modal-content'>
                  <p>Are you sure you want to delete this food item?</p>
                  <div className='delete-warning-box'>
                    <strong>⚠️ This action cannot be undone</strong>
                  </div>
                </div>
                <div className='modal-actions'>
                  <button
                    className='btn-cancel'
                    onClick={() => setDeleteConfirm(null)}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                  <button
                    className='btn-confirm-delete'
                    onClick={() => handleDeleteFood(deleteConfirm)}
                    disabled={loading}
                  >
                    {loading ? '🔄 Deleting...' : '🗑️ Delete'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default AdminPanel
