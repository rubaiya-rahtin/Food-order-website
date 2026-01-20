import Food from '../models/Food.js';

export const getAllFoods = async (req, res) => {
  try {
    const { 
      category, 
      search, 
      page = 1, 
      limit = 10,
      sortBy = 'createdAt',
      order = 'desc',
      minPrice,
      maxPrice,
      rating,
      isVegan,
      isGlutenFree,
      isSpicy,
      isAvailable
    } = req.query;

    let query = {};

    // Category filter
    if (category) {
      query.category = category;
    }

    // Search filter - search in name and description
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    // Rating filter
    if (rating) {
      query.rating = { $gte: parseFloat(rating) };
    }

    // Dietary filters
    if (isVegan === 'true') query.isVegan = true;
    if (isGlutenFree === 'true') query.isGlutenFree = true;
    if (isSpicy === 'true') query.isSpicy = true;

    // Availability filter
    if (isAvailable === 'true') {
      query.isAvailable = true;
    } else if (isAvailable === 'false') {
      query.isAvailable = false;
    }

    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Sorting
    const sortObj = {};
    const validSortFields = ['createdAt', 'price', 'rating', 'reviews', 'preparationTime'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const sortOrder = order === 'asc' ? 1 : -1;
    sortObj[sortField] = sortOrder;

    const foods = await Food.find(query)
      .sort(sortObj)
      .skip(skip)
      .limit(limitNum);

    const total = await Food.countDocuments(query);

    res.status(200).json({
      success: true,
      count: foods.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      foods
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

export const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({ message: 'Food not found', status: false });
    }

    res.status(200).json({ success: true, food });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

export const getFoodByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const foods = await Food.find({ category });

    if (foods.length === 0) {
      return res.status(404).json({ message: 'No foods found in this category', status: false });
    }

    res.status(200).json({ success: true, count: foods.length, foods });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

export const createFood = async (req, res) => {
  try {
    const { name, description, price, category, image } = req.body;

    if (!name || !description || !price || !category || !image) {
      return res.status(400).json({ message: 'Please provide all required fields', status: false });
    }

    const food = await Food.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Food created successfully',
      food
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

export const updateFood = async (req, res) => {
  try {
    let food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({ message: 'Food not found', status: false });
    }

    food = await Food.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      message: 'Food updated successfully',
      food
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

export const deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);

    if (!food) {
      return res.status(404).json({ message: 'Food not found', status: false });
    }

    res.status(200).json({
      success: true,
      message: 'Food deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

export const getCategories = async (req, res) => {
  try {
    const categories = await Food.distinct('category');
    res.status(200).json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

// Search foods
export const searchFoods = async (req, res) => {
  try {
    const { query, limit = 10 } = req.query;

    if (!query || query.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Please provide a search query'
      });
    }

    const foods = await Food.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
        { category: { $regex: query, $options: 'i' } }
      ]
    }).limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: foods.length,
      foods
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

// Get trending foods (most reviewed)
export const getTrendingFoods = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const foods = await Food.find({ isAvailable: true })
      .sort({ reviews: -1, rating: -1 })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: foods.length,
      foods
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

// Get top rated foods
export const getTopRatedFoods = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const foods = await Food.find({ isAvailable: true })
      .sort({ rating: -1, reviews: -1 })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: foods.length,
      foods
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

// Get foods with dietary filters
export const getDietaryFoods = async (req, res) => {
  try {
    const { isVegan, isGlutenFree, isSpicy, page = 1, limit = 10 } = req.query;

    let query = { isAvailable: true };

    if (isVegan === 'true') query.isVegan = true;
    if (isGlutenFree === 'true') query.isGlutenFree = true;
    if (isSpicy === 'true') query.isSpicy = true;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const foods = await Food.find(query)
      .sort({ rating: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Food.countDocuments(query);

    res.status(200).json({
      success: true,
      count: foods.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      foods
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

// Get food recommendations based on category
export const getRecommendations = async (req, res) => {
  try {
    const { foodId, limit = 5 } = req.query;

    if (!foodId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a foodId'
      });
    }

    const food = await Food.findById(foodId);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food not found'
      });
    }

    const recommendations = await Food.find({
      category: food.category,
      _id: { $ne: foodId },
      isAvailable: true
    })
      .sort({ rating: -1, reviews: -1 })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: recommendations.length,
      recommendations
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

// Get foods by price range
export const getFoodsByPrice = async (req, res) => {
  try {
    const { minPrice = 0, maxPrice = 1000, page = 1, limit = 10 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const foods = await Food.find({
      price: { $gte: parseFloat(minPrice), $lte: parseFloat(maxPrice) },
      isAvailable: true
    })
      .sort({ price: 1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Food.countDocuments({
      price: { $gte: parseFloat(minPrice), $lte: parseFloat(maxPrice) },
      isAvailable: true
    });

    res.status(200).json({
      success: true,
      count: foods.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      foods
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

// Get quick items (fast preparation)
export const getQuickItems = async (req, res) => {
  try {
    const { maxTime = 20, limit = 10 } = req.query;

    const foods = await Food.find({
      preparationTime: { $lte: parseInt(maxTime) },
      isAvailable: true
    })
      .sort({ preparationTime: 1, rating: -1 })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: foods.length,
      foods
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};
