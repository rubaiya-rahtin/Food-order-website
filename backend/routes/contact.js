import express from 'express';
import { protect, authorize } from '../middleware/auth.js';
import {
  submitContactForm,
  getContactMessages,
  getContactById,
  replyToContact,
  updateContactStatus,
  deleteContact,
  getContactStats,
  getContactFormData
} from '../controllers/contactController.js';

const router = express.Router();

// Public routes
router.post('/', submitContactForm);
router.get('/form-data', getContactFormData);

// Admin routes
router.get('/messages', protect, authorize('admin'), getContactMessages);
router.get('/stats', protect, authorize('admin'), getContactStats);
router.get('/:id', protect, authorize('admin'), getContactById);
router.patch('/:id/reply', protect, authorize('admin'), replyToContact);
router.patch('/:id/status', protect, authorize('admin'), updateContactStatus);
router.delete('/:id', protect, authorize('admin'), deleteContact);

export default router;
