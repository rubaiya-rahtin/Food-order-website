import Cart from '../models/Cart.js';
import Food from '../models/Food.js';

// Get user's cart
export const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.user.id }).populate('items.foodId');
    
    if (!cart) {
      // Create a new cart if doesn't exist
      cart = await Cart.create({ userId: req.user.id, items: [] });
    }

    // Calculate total price
    let totalPrice = 0;
    cart.items.forEach((item) => {
      if (item.foodId) {
        totalPrice += item.foodId.price * item.quantity;
      }
    });

    cart.totalPrice = totalPrice;
    await cart.save();

    res.status(200).json({
      success: true,
      cart,
      message: 'Cart retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Add item to cart
export const addToCart = async (req, res) => {
  try {
    const { foodId, quantity } = req.body;

    if (!foodId || !quantity) {
      return res.status(400).json({
        success: false,
        message: 'Please provide foodId and quantity'
      });
    }

    // Verify food exists
    const food = await Food.findById(foodId);
    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      });
    }

    // Find or create cart
    let cart = await Cart.findOne({ userId: req.user.id });
    
    if (!cart) {
      cart = await Cart.create({
        userId: req.user.id,
        items: [{ foodId, quantity: parseInt(quantity) }]
      });
    } else {
      // Check if item already exists in cart
      const itemIndex = cart.items.findIndex((item) => item.foodId.toString() === foodId);

      if (itemIndex > -1) {
        // Update quantity if item exists
        cart.items[itemIndex].quantity += parseInt(quantity);
      } else {
        // Add new item if doesn't exist
        cart.items.push({ foodId, quantity: parseInt(quantity) });
      }
    }

    // Calculate total price
    cart = await Cart.findById(cart._id).populate('items.foodId');
    let totalPrice = 0;
    cart.items.forEach((item) => {
      if (item.foodId) {
        totalPrice += item.foodId.price * item.quantity;
      }
    });
    cart.totalPrice = totalPrice;
    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Item added to cart successfully',
      cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Remove item from cart
export const removeFromCart = async (req, res) => {
  try {
    const { foodId } = req.body;

    if (!foodId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide foodId'
      });
    }

    const cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    // Remove item from cart
    cart.items = cart.items.filter((item) => item.foodId.toString() !== foodId);

    // Calculate total price
    const populatedCart = await Cart.findById(cart._id).populate('items.foodId');
    let totalPrice = 0;
    populatedCart.items.forEach((item) => {
      if (item.foodId) {
        totalPrice += item.foodId.price * item.quantity;
      }
    });
    populatedCart.totalPrice = totalPrice;
    await populatedCart.save();

    res.status(200).json({
      success: true,
      message: 'Item removed from cart successfully',
      cart: populatedCart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update cart item quantity
export const updateCartQuantity = async (req, res) => {
  try {
    const { foodId, quantity } = req.body;

    if (!foodId || quantity === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide foodId and quantity'
      });
    }

    if (quantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be at least 1'
      });
    }

    const cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    const itemIndex = cart.items.findIndex((item) => item.foodId.toString() === foodId);

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    cart.items[itemIndex].quantity = parseInt(quantity);
    const populatedCart = await Cart.findById(cart._id).populate('items.foodId');
    
    // Calculate total price
    let totalPrice = 0;
    populatedCart.items.forEach((item) => {
      if (item.foodId) {
        totalPrice += item.foodId.price * item.quantity;
      }
    });
    populatedCart.totalPrice = totalPrice;
    await populatedCart.save();

    res.status(200).json({
      success: true,
      message: 'Cart quantity updated successfully',
      cart: populatedCart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Clear cart
export const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Cart cleared successfully',
      cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
