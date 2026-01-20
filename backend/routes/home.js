import express from 'express';
import {
  getHomeData,
  getMenuData,
  getFeaturedItems,
  getSpecialOffers,
  getCategoriesWithCount,
  getStatistics,
  getSearchSuggestions,
  getBestSellers
} from '../controllers/homeController.js';

const router = express.Router();

// Home page data
router.get('/', getHomeData);

// Menu with filters
router.get('/menu', getMenuData);

// Featured items
router.get('/featured', getFeaturedItems);

// Special offers
router.get('/offers', getSpecialOffers);

// Categories with count
router.get('/categories/count', getCategoriesWithCount);

// Statistics
router.get('/statistics', getStatistics);

// Search suggestions
router.get('/search/suggestions', getSearchSuggestions);

// Best sellers
router.get('/bestsellers', getBestSellers);

export default router;
