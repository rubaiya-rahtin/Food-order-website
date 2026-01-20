import express from 'express';
import * as mobileController from '../controllers/mobileController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public mobile endpoints
router.get('/app-data', mobileController.getMobileAppData);
router.get('/menu', mobileController.getMobileMenu);
router.get('/food/:id', mobileController.getMobileFoodDetail);
router.get('/search', mobileController.mobileSearch);
router.get('/settings', mobileController.getMobileAppSettings);

// Protected mobile endpoints (require auth)
router.use(protect);
router.get('/cart', mobileController.getMobileCart);
router.post('/cart/quick-add', mobileController.mobileQuickAddToCart);
router.get('/orders', mobileController.mobileOrdersQuickView);
router.get('/notifications', mobileController.getMobileNotifications);
router.post('/feedback', mobileController.sendMobileAppFeedback);

export default router;
