import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getCart,
  addToCart,
  removeFromCart,
  updateCartQuantity,
  clearCart
} from '../controllers/cartController.js';

const router = express.Router();

// Get user's cart
router.get('/', protect, getCart);

// Add to cart
router.post('/add', protect, addToCart);

// Remove from cart
router.post('/remove', protect, removeFromCart);

// Update cart item quantity
router.put('/update', protect, updateCartQuantity);

// Clear cart
router.delete('/clear', protect, clearCart);

export default router;
