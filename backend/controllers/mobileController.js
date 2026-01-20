import Food from '../models/Food.js';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';

// Get mobile app data (optimized for mobile)
export const getMobileAppData = async (req, res) => {
  try {
    const [
      categories,
      featured,
      trending,
      allOrders
    ] = await Promise.all([
      Food.distinct('category'),
      
      Food.find({ isAvailable: true })
        .select('name price rating image category')
        .limit(6),
      
      Food.find({ isAvailable: true })
        .sort({ reviews: -1 })
        .select('name price rating image')
        .limit(4),
      
      Order.countDocuments()
    ]);

    res.status(200).json({
      success: true,
      mobile: {
        categories,
        featured,
        trending,
        totalOrders: allOrders
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get mobile menu (paginated for mobile)
export const getMobileMenu = async (req, res) => {
  try {
    const { category = 'all', page = 1, limit = 8 } = req.query;

    let query = { isAvailable: true };
    if (category !== 'all') {
      query.category = category;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const foods = await Food.find(query)
      .select('name price rating image category')
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    const total = await Food.countDocuments(query);

    res.status(200).json({
      success: true,
      count: foods.length,
      total,
      page: parseInt(page),
      hasMore: skip + foods.length < total,
      foods
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get mobile food detail
export const getMobileFoodDetail = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).lean();

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food not found'
      });
    }

    res.status(200).json({
      success: true,
      food
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Mobile search (simplified)
export const mobileSearch = async (req, res) => {
  try {
    const { q, limit = 10 } = req.query;

    if (!q || q.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Query must be at least 2 characters'
      });
    }

    const results = await Food.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } }
      ],
      isAvailable: true
    })
      .select('name price rating image')
      .limit(parseInt(limit))
      .lean();

    res.status(200).json({
      success: true,
      count: results.length,
      results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Mobile cart quick operations
export const getMobileCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id })
      .populate('items.foodId', 'name price image')
      .lean();

    if (!cart) {
      return res.status(200).json({
        success: true,
        cart: {
          items: [],
          totalPrice: 0,
          itemCount: 0
        }
      });
    }

    res.status(200).json({
      success: true,
      cart: {
        items: cart.items,
        totalPrice: cart.totalPrice,
        itemCount: cart.items.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Mobile quick add to cart
export const mobileQuickAddToCart = async (req, res) => {
  try {
    const { foodId, quantity = 1 } = req.body;

    if (!foodId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide foodId'
      });
    }

    const food = await Food.findById(foodId);
    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food not found'
      });
    }

    let cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      cart = await Cart.create({
        userId: req.user.id,
        items: [{ foodId, quantity: parseInt(quantity) }]
      });
    } else {
      const itemIndex = cart.items.findIndex(
        item => item.foodId.toString() === foodId
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += parseInt(quantity);
      } else {
        cart.items.push({ foodId, quantity: parseInt(quantity) });
      }
    }

    const populatedCart = await Cart.findById(cart._id)
      .populate('items.foodId', 'name price');

    let totalPrice = 0;
    populatedCart.items.forEach(item => {
      totalPrice += item.foodId.price * item.quantity;
    });

    populatedCart.totalPrice = totalPrice;
    await populatedCart.save();

    res.status(200).json({
      success: true,
      message: 'Item added to cart',
      cart: {
        itemCount: cart.items.length,
        totalPrice
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Mobile order quick view
export const mobileOrdersQuickView = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id })
      .select('_id totalAmount finalAmount orderStatus paymentStatus createdAt items')
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    const formattedOrders = orders.map(order => ({
      id: order._id,
      amount: order.finalAmount,
      status: order.orderStatus,
      date: order.createdAt,
      itemCount: order.items.length
    }));

    res.status(200).json({
      success: true,
      orders: formattedOrders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get app settings and configuration
export const getMobileAppSettings = async (req, res) => {
  try {
    const settings = {
      appVersion: '1.0.0',
      minimumAppVersion: '1.0.0',
      updateRequired: false,
      currencies: ['USD', 'EUR', 'GBP'],
      defaultCurrency: 'USD',
      languages: ['en', 'es', 'fr', 'de'],
      defaultLanguage: 'en',
      supportedPaymentMethods: ['card', 'cash'],
      deliveryFee: 2,
      freeDeliveryThreshold: 50,
      features: {
        promoCode: true,
        reviews: true,
        savedAddresses: true,
        favorites: true,
        liveTracking: false
      }
    };

    res.status(200).json({
      success: true,
      settings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get mobile notifications
export const getMobileNotifications = async (req, res) => {
  try {
    // Get user's recent orders
    const recentOrders = await Order.find({ userId: req.user.id })
      .select('orderStatus createdAt _id')
      .sort({ createdAt: -1 })
      .limit(5);

    const notifications = recentOrders.map(order => ({
      id: order._id,
      title: `Order ${order._id}`,
      message: `Your order status: ${order.orderStatus}`,
      timestamp: order.createdAt,
      read: false
    }));

    res.status(200).json({
      success: true,
      notifications
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Mobile app feedback
export const sendMobileAppFeedback = async (req, res) => {
  try {
    const { rating, message, appVersion } = req.body;

    if (!rating || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide rating and message'
      });
    }

    // Store feedback (can be saved to database)
    console.log('[MOBILE FEEDBACK]', {
      userId: req.user.id,
      rating,
      message,
      appVersion,
      timestamp: new Date()
    });

    res.status(200).json({
      success: true,
      message: 'Thank you for your feedback!'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
