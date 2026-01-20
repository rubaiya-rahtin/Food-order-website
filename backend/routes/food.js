import express from 'express';
import {
  getAllFoods,
  getFoodById,
  getFoodByCategory,
  createFood,
  updateFood,
  deleteFood,
  getCategories,
  searchFoods,
  getTrendingFoods,
  getTopRatedFoods,
  getDietaryFoods,
  getRecommendations,
  getFoodsByPrice,
  getQuickItems
} from '../controllers/foodController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllFoods);
router.get('/search', searchFoods);
router.get('/trending', getTrendingFoods);
router.get('/top-rated', getTopRatedFoods);
router.get('/dietary', getDietaryFoods);
router.get('/recommendations', getRecommendations);
router.get('/price-range', getFoodsByPrice);
router.get('/quick-items', getQuickItems);
router.get('/categories', getCategories);
router.get('/category/:category', getFoodByCategory);
router.get('/:id', getFoodById);

// Admin routes
router.post('/', protect, authorize('admin'), createFood);
router.put('/:id', protect, authorize('admin'), updateFood);
router.delete('/:id', protect, authorize('admin'), deleteFood);

export default router;
