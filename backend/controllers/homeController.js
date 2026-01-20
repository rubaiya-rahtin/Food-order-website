import Food from '../models/Food.js';
import Order from '../models/Order.js';
import Review from '../models/Review.js';

// Get home page data
export const getHomeData = async (req, res) => {
  try {
    const [
      featuredFoods,
      trendingFoods,
      topRatedFoods,
      categories,
      totalOrders,
      totalUsers,
      specialOffers
    ] = await Promise.all([
      Food.find({ isAvailable: true })
        .sort({ createdAt: -1 })
        .limit(8),
      
      Food.find({ isAvailable: true })
        .sort({ reviews: -1, rating: -1 })
        .limit(6),
      
      Food.find({ isAvailable: true, rating: { $gte: 4.5 } })
        .sort({ rating: -1 })
        .limit(4),
      
      Food.distinct('category'),
      
      Order.countDocuments(),
      
      Food.countDocuments(),
      
      Food.find({ isAvailable: true })
        .sort({ rating: -1 })
        .limit(10)
        .select('name price rating reviews image isVegan isGlutenFree')
    ]);

    res.status(200).json({
      success: true,
      homeData: {
        featuredFoods,
        trendingFoods,
        topRatedFoods,
        categories,
        statistics: {
          totalOrders,
          totalUsers
        },
        specialOffers
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get menu with filters
export const getMenuData = async (req, res) => {
  try {
    const {
      category,
      page = 1,
      limit = 12,
      sortBy = 'popularity',
      search,
      minPrice,
      maxPrice,
      dietary = 'all'
    } = req.query;

    let query = { isAvailable: true };

    // Category filter
    if (category && category !== 'all') {
      query.category = category;
    }

    // Search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Price filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    // Dietary filter
    if (dietary !== 'all') {
      if (dietary === 'vegan') query.isVegan = true;
      if (dietary === 'gluten-free') query.isGlutenFree = true;
      if (dietary === 'spicy') query.isSpicy = true;
    }

    // Sorting
    const sortObj = {};
    switch (sortBy) {
      case 'price-low':
        sortObj.price = 1;
        break;
      case 'price-high':
        sortObj.price = -1;
        break;
      case 'rating':
        sortObj.rating = -1;
        break;
      case 'newest':
        sortObj.createdAt = -1;
        break;
      case 'popularity':
      default:
        sortObj.reviews = -1;
        sortObj.rating = -1;
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const foods = await Food.find(query)
      .sort(sortObj)
      .skip(skip)
      .limit(limitNum);

    const total = await Food.countDocuments(query);

    const categories = await Food.distinct('category');

    const priceRange = await Food.aggregate([
      { $match: { isAvailable: true } },
      {
        $group: {
          _id: null,
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      foods,
      pagination: {
        total,
        pages: Math.ceil(total / limitNum),
        currentPage: pageNum,
        limit: limitNum
      },
      filters: {
        categories,
        priceRange: priceRange[0] || { minPrice: 0, maxPrice: 0 },
        dietaryOptions: ['vegan', 'gluten-free', 'spicy'],
        sortOptions: [
          { value: 'popularity', label: 'Most Popular' },
          { value: 'newest', label: 'Newest' },
          { value: 'price-low', label: 'Price: Low to High' },
          { value: 'price-high', label: 'Price: High to Low' },
          { value: 'rating', label: 'Highest Rated' }
        ]
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get featured items
export const getFeaturedItems = async (req, res) => {
  try {
    const { limit = 8 } = req.query;

    const featured = await Food.find({ isAvailable: true })
      .sort({ rating: -1, reviews: -1 })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: featured.length,
      featured
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get special offers/deals
export const getSpecialOffers = async (req, res) => {
  try {
    const offers = await Food.find({
      isAvailable: true,
      $or: [
        { discount: { $gt: 0 } },
        { rating: { $gte: 4.7 } }
      ]
    })
      .sort({ rating: -1 })
      .limit(10);

    res.status(200).json({
      success: true,
      count: offers.length,
      offers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get categories with counts
export const getCategoriesWithCount = async (req, res) => {
  try {
    const categories = await Food.aggregate([
      { $match: { isAvailable: true } },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          avgRating: { $avg: '$rating' }
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.status(200).json({
      success: true,
      categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get statistics
export const getStatistics = async (req, res) => {
  try {
    const [
      totalFoods,
      totalCategories,
      totalOrders,
      totalReviews,
      avgRating
    ] = await Promise.all([
      Food.countDocuments({ isAvailable: true }),
      Food.distinct('category').then(cats => cats.length),
      Order.countDocuments(),
      Review.countDocuments(),
      Food.aggregate([
        { $match: { isAvailable: true } },
        { $group: { _id: null, avgRating: { $avg: '$rating' } } }
      ])
    ]);

    res.status(200).json({
      success: true,
      statistics: {
        totalFoods,
        totalCategories,
        totalOrders,
        totalReviews,
        avgRating: avgRating[0]?.avgRating.toFixed(1) || 0
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get quick search suggestions
export const getSearchSuggestions = async (req, res) => {
  try {
    const { q = '' } = req.query;

    if (q.length < 2) {
      return res.status(200).json({
        success: true,
        suggestions: []
      });
    }

    const suggestions = await Food.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } }
      ],
      isAvailable: true
    })
      .select('name category')
      .limit(10);

    res.status(200).json({
      success: true,
      suggestions: suggestions.map(s => ({
        name: s.name,
        category: s.category
      }))
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get best sellers
export const getBestSellers = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const bestSellers = await Order.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.foodId',
          totalSold: { $sum: '$items.quantity' },
          totalRevenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } }
        }
      },
      { $sort: { totalSold: -1 } },
      { $limit: parseInt(limit) },
      {
        $lookup: {
          from: 'foods',
          localField: '_id',
          foreignField: '_id',
          as: 'foodDetails'
        }
      },
      { $unwind: '$foodDetails' }
    ]);

    res.status(200).json({
      success: true,
      count: bestSellers.length,
      bestSellers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
