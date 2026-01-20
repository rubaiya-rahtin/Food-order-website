import Review from '../models/Review.js';
import Food from '../models/Food.js';
import Order from '../models/Order.js';

// Add a review
export const addReview = async (req, res) => {
  try {
    const { foodId, rating, comment } = req.body;

    if (!foodId || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Please provide foodId, rating, and comment'
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      });
    }

    // Check if food exists
    const food = await Food.findById(foodId);
    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      });
    }

    // Check if user has already reviewed this food
    const existingReview = await Review.findOne({
      foodId,
      userId: req.user.id
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this food. You can update your review instead.'
      });
    }

    // Check if user has purchased this food
    const purchaseRecord = await Order.findOne({
      userId: req.user.id,
      'items.foodId': foodId,
      paymentStatus: 'completed'
    });

    // Create review
    const review = await Review.create({
      foodId,
      userId: req.user.id,
      rating,
      comment,
      isVerifiedPurchase: !!purchaseRecord
    });

    // Update food rating
    const allReviews = await Review.find({ foodId });
    const averageRating = allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length;
    
    await Food.findByIdAndUpdate(foodId, {
      rating: Math.round(averageRating * 10) / 10,
      reviews: allReviews.length
    });

    res.status(201).json({
      success: true,
      review: await Review.findById(review._id).populate('userId', 'name profileImage'),
      message: 'Review added successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get reviews for a food
export const getFoodReviews = async (req, res) => {
  try {
    const { foodId } = req.params;
    const { page = 1, limit = 10, sortBy = 'createdAt' } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const reviews = await Review.find({ foodId })
      .populate('userId', 'name profileImage')
      .sort({ [sortBy]: sortBy === 'createdAt' ? -1 : 1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Review.countDocuments({ foodId });

    res.status(200).json({
      success: true,
      reviews,
      pagination: {
        total,
        pages: Math.ceil(total / parseInt(limit)),
        currentPage: parseInt(page),
        limit: parseInt(limit)
      },
      message: 'Reviews retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get review by ID
export const getReviewById = async (req, res) => {
  try {
    const { reviewId } = req.params;

    const review = await Review.findById(reviewId)
      .populate('userId', 'name profileImage')
      .populate('foodId', 'name');

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    res.status(200).json({
      success: true,
      review,
      message: 'Review retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update review
export const updateReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { rating, comment } = req.body;

    const review = await Review.findById(reviewId);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    // Check if user is the review author
    if (review.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this review'
      });
    }

    if (rating && (rating < 1 || rating > 5)) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      });
    }

    const oldRating = review.rating;
    review.rating = rating || review.rating;
    review.comment = comment || review.comment;
    review.updatedAt = new Date();

    await review.save();

    // Update food rating if rating changed
    if (rating && rating !== oldRating) {
      const allReviews = await Review.find({ foodId: review.foodId });
      const averageRating = allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length;
      
      await Food.findByIdAndUpdate(review.foodId, {
        rating: Math.round(averageRating * 10) / 10
      });
    }

    res.status(200).json({
      success: true,
      review: await Review.findById(reviewId).populate('userId', 'name profileImage'),
      message: 'Review updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete review
export const deleteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;

    const review = await Review.findById(reviewId);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    // Check if user is the review author
    if (review.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this review'
      });
    }

    const foodId = review.foodId;
    await Review.findByIdAndDelete(reviewId);

    // Update food rating
    const allReviews = await Review.find({ foodId });
    
    if (allReviews.length > 0) {
      const averageRating = allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length;
      await Food.findByIdAndUpdate(foodId, {
        rating: Math.round(averageRating * 10) / 10,
        reviews: allReviews.length
      });
    } else {
      await Food.findByIdAndUpdate(foodId, {
        rating: 4.5,
        reviews: 0
      });
    }

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Mark review as helpful
export const markHelpful = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { helpful } = req.body;

    const review = await Review.findById(reviewId);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    if (helpful) {
      review.helpful += 1;
    } else {
      review.unhelpful += 1;
    }

    await review.save();

    res.status(200).json({
      success: true,
      review,
      message: 'Thank you for your feedback'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get user's reviews
export const getUserReviews = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const reviews = await Review.find({ userId: req.user.id })
      .populate('foodId', 'name image')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Review.countDocuments({ userId: req.user.id });

    res.status(200).json({
      success: true,
      reviews,
      pagination: {
        total,
        pages: Math.ceil(total / parseInt(limit)),
        currentPage: parseInt(page),
        limit: parseInt(limit)
      },
      message: 'User reviews retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
