import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  addReview,
  getFoodReviews,
  getReviewById,
  updateReview,
  deleteReview,
  markHelpful,
  getUserReviews
} from '../controllers/reviewController.js';

const router = express.Router();

// Public routes
router.get('/food/:foodId', getFoodReviews);
router.get('/:reviewId', getReviewById);

// Protected routes (require authentication)
router.post('/', protect, addReview);
router.put('/:reviewId', protect, updateReview);
router.delete('/:reviewId', protect, deleteReview);
router.patch('/:reviewId/helpful', protect, markHelpful);
router.get('/user/my-reviews', protect, getUserReviews);

export default router;
