import Order from '../models/Order.js';
import Food from '../models/Food.js';
import User from '../models/User.js';

// Get dashboard statistics
export const getDashboardStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalFoodItems = await Food.countDocuments();
    
    // Revenue calculation
    const completedOrders = await Order.find({
      paymentStatus: 'completed'
    });
    
    let totalRevenue = 0;
    completedOrders.forEach((order) => {
      totalRevenue += order.finalAmount;
    });

    // Orders by status
    const ordersByStatus = await Order.aggregate([
      {
        $group: {
          _id: '$orderStatus',
          count: { $sum: 1 }
        }
      }
    ]);

    // Top selling foods
    const topFoods = await Order.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.foodId',
          totalSold: { $sum: '$items.quantity' },
          name: { $first: '$items.name' }
        }
      },
      { $sort: { totalSold: -1 } },
      { $limit: 10 }
    ]);

    // Monthly revenue
    const monthlyRevenue = await Order.aggregate([
      {
        $match: { paymentStatus: 'completed' }
      },
      {
        $group: {
          _id: {
            month: { $month: '$createdAt' },
            year: { $year: '$createdAt' }
          },
          revenue: { $sum: '$finalAmount' },
          orders: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalOrders,
        totalUsers,
        totalFoodItems,
        totalRevenue,
        ordersByStatus,
        topFoods,
        monthlyRevenue
      },
      message: 'Dashboard statistics retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all orders with filters
export const getOrdersWithFilters = async (req, res) => {
  try {
    const { status, paymentStatus, page = 1, limit = 10, sortBy = 'createdAt', order = 'desc' } = req.query;

    let filter = {};
    
    if (status) filter.orderStatus = status;
    if (paymentStatus) filter.paymentStatus = paymentStatus;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const orders = await Order.find(filter)
      .populate('userId', 'name email phone')
      .sort({ [sortBy]: order === 'desc' ? -1 : 1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Order.countDocuments(filter);

    res.status(200).json({
      success: true,
      orders,
      pagination: {
        total,
        pages: Math.ceil(total / parseInt(limit)),
        currentPage: parseInt(page),
        limit: parseInt(limit)
      },
      message: 'Orders retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get user analytics
export const getUserAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    
    // New users this month
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    
    const newUsersThisMonth = await User.countDocuments({
      createdAt: { $gte: startOfMonth }
    });

    // Users by registration month
    const usersByMonth = await User.aggregate([
      {
        $group: {
          _id: {
            month: { $month: '$createdAt' },
            year: { $year: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Most active users (by order count)
    const mostActiveUsers = await Order.aggregate([
      {
        $group: {
          _id: '$userId',
          orderCount: { $sum: 1 },
          totalSpent: { $sum: '$finalAmount' }
        }
      },
      { $sort: { orderCount: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user'
        }
      }
    ]);

    res.status(200).json({
      success: true,
      analytics: {
        totalUsers,
        newUsersThisMonth,
        usersByMonth,
        mostActiveUsers
      },
      message: 'User analytics retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get food sales analytics
export const getFoodAnalytics = async (req, res) => {
  try {
    // Best selling foods
    const bestSellingFoods = await Order.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.foodId',
          totalSold: { $sum: '$items.quantity' },
          totalRevenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } },
          name: { $first: '$items.name' }
        }
      },
      { $sort: { totalSold: -1 } },
      { $limit: 20 }
    ]);

    // Foods by category
    const foodsByCategory = await Food.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          avgPrice: { $avg: '$price' },
          avgRating: { $avg: '$rating' }
        }
      }
    ]);

    // Low stock items
    const totalFoods = await Food.countDocuments();
    const unavailableFoods = await Food.countDocuments({ isAvailable: false });

    res.status(200).json({
      success: true,
      analytics: {
        bestSellingFoods,
        foodsByCategory,
        totalFoods,
        unavailableFoods
      },
      message: 'Food analytics retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Export reports
export const exportReport = async (req, res) => {
  try {
    const { reportType, startDate, endDate } = req.query;

    let query = {};
    
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    let data;
    const filename = `${reportType}_${new Date().toISOString().split('T')[0]}.json`;

    switch (reportType) {
      case 'orders':
        data = await Order.find(query).populate('userId');
        break;
      case 'users':
        data = await User.find(query);
        break;
      case 'foods':
        data = await Food.find(query);
        break;
      default:
        return res.status(400).json({
          success: false,
          message: 'Invalid report type'
        });
    }

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(JSON.stringify(data, null, 2));
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
