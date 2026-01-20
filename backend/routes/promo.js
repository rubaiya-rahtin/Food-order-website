import express from 'express';
import { protect, authorize } from '../middleware/auth.js';
import {
  createPromoCode,
  getAllPromoCodes,
  validatePromoCode,
  updatePromoCode,
  deletePromoCode,
  getAvailablePromoCodes
} from '../controllers/promoController.js';

const router = express.Router();

// Public routes
router.get('/available', getAvailablePromoCodes);
router.post('/validate', validatePromoCode);

// Admin routes
router.post('/', protect, authorize('admin'), createPromoCode);
router.get('/', protect, authorize('admin'), getAllPromoCodes);
router.put('/:id', protect, authorize('admin'), updatePromoCode);
router.delete('/:id', protect, authorize('admin'), deletePromoCode);

export default router;
