import Order from '../models/Order.js';
import Food from '../models/Food.js';

export const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty', status: false });
    }

    if (!shippingAddress || !shippingAddress.email || !shippingAddress.phone) {
      return res.status(400).json({ message: 'Please provide complete delivery information', status: false });
    }

    let totalAmount = 0;
    const orderItems = [];

    for (let item of items) {
      const food = await Food.findById(item.foodId);
      
      if (!food) {
        return res.status(404).json({ message: `Food with ID ${item.foodId} not found`, status: false });
      }

      orderItems.push({
        foodId: food._id,
        name: food.name,
        price: food.price,
        quantity: item.quantity,
        image: food.image
      });

      totalAmount += food.price * item.quantity;
    }

    const deliveryFee = totalAmount > 50 ? 0 : 2;
    const finalAmount = totalAmount + deliveryFee;

    const order = await Order.create({
      userId: req.user ? req.user._id : null, // Optional userId for guest orders
      items: orderItems,
      totalAmount,
      deliveryFee,
      finalAmount,
      shippingAddress,
      paymentMethod,
      paymentStatus: paymentMethod === 'cash' ? 'pending' : 'completed'
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate('items.foodId')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.foodId');

    if (!order) {
      return res.status(404).json({ message: 'Order not found', status: false });
    }

    // Check if user is authorized
    if (order.userId.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Not authorized to access this order', status: false });
    }

    res.status(200).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;
    const validStatuses = ['pending', 'confirmed', 'preparing', 'ready', 'out-for-delivery', 'delivered', 'cancelled'];

    if (!validStatuses.includes(orderStatus)) {
      return res.status(400).json({ message: 'Invalid order status', status: false });
    }

    let order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found', status: false });
    }

    order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus, updatedAt: new Date() },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const { orderStatus, page = 1, limit = 10 } = req.query;
    let query = {};

    if (orderStatus) {
      query.orderStatus = orderStatus;
    }

    const skip = (page - 1) * limit;
    const orders = await Order.find(query)
      .populate('userId', 'name email phone')
      .populate('items.foodId')
      .limit(limit * 1)
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await Order.countDocuments(query);

    res.status(200).json({
      success: true,
      count: orders.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      orders
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};

export const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found', status: false });
    }

    if (order.userId.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Not authorized to cancel this order', status: false });
    }

    if (['delivered', 'cancelled'].includes(order.orderStatus)) {
      return res.status(400).json({ message: `Order cannot be cancelled when status is ${order.orderStatus}`, status: false });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus: 'cancelled', updatedAt: new Date() },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Order cancelled successfully',
      order: updatedOrder
    });
  } catch (error) {
    res.status(500).json({ message: error.message, status: false });
  }
};
