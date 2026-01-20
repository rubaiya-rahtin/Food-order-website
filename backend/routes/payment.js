import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  createPaymentIntent,
  confirmPayment,
  handleWebhook,
  getPaymentHistory,
  processRefund
} from '../controllers/paymentController.js';

const router = express.Router();

// Create payment intent
router.post('/create-intent', protect, createPaymentIntent);

// Confirm payment
router.post('/confirm', protect, confirmPayment);

// Webhook endpoint (no auth required)
router.post('/webhook', express.raw({ type: 'application/json' }), handleWebhook);

// Get payment history
router.get('/history', protect, getPaymentHistory);

// Process refund
router.post('/refund', protect, processRefund);

export default router;
