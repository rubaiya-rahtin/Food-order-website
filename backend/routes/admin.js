import express from 'express';
import { protect, authorize } from '../middleware/auth.js';
import {
  getDashboardStats,
  getOrdersWithFilters,
  getUserAnalytics,
  getFoodAnalytics,
  exportReport
} from '../controllers/adminController.js';

const router = express.Router();

// All admin routes require authentication and admin role
router.use(protect);
router.use(authorize('admin'));

// Dashboard
router.get('/dashboard/stats', getDashboardStats);

// Orders management
router.get('/orders', getOrdersWithFilters);

// Analytics
router.get('/analytics/users', getUserAnalytics);
router.get('/analytics/foods', getFoodAnalytics);

// Reports
router.get('/export/report', exportReport);

export default router;
