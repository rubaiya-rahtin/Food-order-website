import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'
import { assets } from '../../assets/assets'

const Cart = () => {
  const { cartItems, food_list, removeFromCart, addToCart, getTotalCartAmount, token } = useContext(StoreContext)
  const navigate = useNavigate()

  const cartItemsCount = Object.keys(cartItems).filter(id => cartItems[id] > 0).length
  
  if (cartItemsCount === 0) {
    return (
      <div className='cart-empty'>
        <h2>Your cart is empty</h2>
        <p>Add some delicious items to get started</p>
        <button onClick={() => navigate('/')}>Continue Shopping</button>
      </div>
    )
  }

  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            return (
              <div key={index}>
                <div className="cart-items-title cart-items-item">
                  <img src={item.image} alt="" />
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <div className="cart-quantity-control">
                    <img 
                      src={assets.remove_icon_red} 
                      alt="-" 
                      onClick={() => removeFromCart(item._id)}
                      className="quantity-btn"
                    />
                    <p>{cartItems[item._id]}</p>
                    <img 
                      src={assets.add_icon_green} 
                      alt="+" 
                      onClick={() => addToCart(item._id)}
                      className="quantity-btn"
                    />
                  </div>
                  <p>${item.price * cartItems[item._id]}</p>
                  <p onClick={() => removeFromCart(item._id)} className="cross">×</p>
                </div>
                <hr />
              </div>
            )
          }
        })}
      </div>
      <div className="cart-bottom">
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
              <b>${(getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2).toFixed(2)}</b>
            </div>
          </div>
          <button onClick={() => navigate(token ? '/order' : '/')} className="checkout-btn">
            {token ? 'PROCEED TO CHECKOUT' : 'SIGN IN TO CHECKOUT'}
          </button>
        </div>
        <div className="cart-promocode">
          <div>
            <p>If you have a promo code, Enter it here</p>
            <div className="promocode-input">
              <input type="text" placeholder="promo code" />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
