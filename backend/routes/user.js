import express from 'express';
import {
  updateProfile,
  changePassword,
  getUserProfile,
  getAllUsers,
  deleteUser
} from '../controllers/userController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// User routes
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateProfile);
router.post('/change-password', protect, changePassword);

// Admin routes
router.get('/', protect, authorize('admin'), getAllUsers);
router.delete('/:id', protect, authorize('admin'), deleteUser);

export default router;
