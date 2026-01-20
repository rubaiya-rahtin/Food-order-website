import PromoCode from '../models/PromoCode.js';

// Create promo code (admin only)
export const createPromoCode = async (req, res) => {
  try {
    const { code, discount, description, discountType, minOrderValue, maxUses, validTill, applicableCategories } = req.body;

    if (!code || discount === undefined || !validTill) {
      return res.status(400).json({
        success: false,
        message: 'Please provide code, discount, and validity period'
      });
    }

    // Check if code already exists
    const existingCode = await PromoCode.findOne({ code: code.toUpperCase() });
    if (existingCode) {
      return res.status(409).json({
        success: false,
        message: 'Promo code already exists'
      });
    }

    const promoCode = await PromoCode.create({
      code: code.toUpperCase(),
      discount,
      description,
      discountType,
      minOrderValue,
      maxUses,
      validTill,
      applicableCategories,
      createdBy: req.user.id
    });

    res.status(201).json({
      success: true,
      message: 'Promo code created successfully',
      promoCode
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all promo codes (admin only)
export const getAllPromoCodes = async (req, res) => {
  try {
    const { page = 1, limit = 10, isActive } = req.query;
    let query = {};

    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const promoCodes = await PromoCode.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('createdBy', 'name email');

    const total = await PromoCode.countDocuments(query);

    res.status(200).json({
      success: true,
      promoCodes,
      pagination: {
        total,
        pages: Math.ceil(total / parseInt(limit)),
        currentPage: parseInt(page),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Validate promo code
export const validatePromoCode = async (req, res) => {
  try {
    const { code, orderValue, cartItems } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        message: 'Please provide promo code'
      });
    }

    const promoCode = await PromoCode.findOne({ code: code.toUpperCase(), isActive: true });

    if (!promoCode) {
      return res.status(404).json({
        success: false,
        message: 'Invalid or expired promo code'
      });
    }

    // Check if code is still valid
    if (new Date() > promoCode.validTill) {
      return res.status(400).json({
        success: false,
        message: 'Promo code has expired'
      });
    }

    // Check if code has reached max uses
    if (promoCode.maxUses && promoCode.usedCount >= promoCode.maxUses) {
      return res.status(400).json({
        success: false,
        message: 'Promo code usage limit reached'
      });
    }

    // Check minimum order value
    if (orderValue < promoCode.minOrderValue) {
      return res.status(400).json({
        success: false,
        message: `Minimum order value of $${promoCode.minOrderValue} required`
      });
    }

    // Check applicable categories if specified
    if (promoCode.applicableCategories && promoCode.applicableCategories.length > 0) {
      // Check if at least one item in cart is from applicable category
      // This requires cart items data which should be passed from frontend
    }

    // Calculate discount
    let discount = 0;
    if (promoCode.discountType === 'percentage') {
      discount = (orderValue * promoCode.discount) / 100;
    } else {
      discount = promoCode.discount;
    }

    res.status(200).json({
      success: true,
      message: 'Promo code is valid',
      discount,
      promoCode: {
        code: promoCode.code,
        discount: promoCode.discount,
        discountType: promoCode.discountType,
        description: promoCode.description
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update promo code (admin only)
export const updatePromoCode = async (req, res) => {
  try {
    const { id } = req.params;
    const { discount, description, isActive, maxUses, validTill } = req.body;

    const promoCode = await PromoCode.findById(id);

    if (!promoCode) {
      return res.status(404).json({
        success: false,
        message: 'Promo code not found'
      });
    }

    if (discount !== undefined) promoCode.discount = discount;
    if (description !== undefined) promoCode.description = description;
    if (isActive !== undefined) promoCode.isActive = isActive;
    if (maxUses !== undefined) promoCode.maxUses = maxUses;
    if (validTill !== undefined) promoCode.validTill = validTill;

    promoCode.updatedAt = new Date();
    await promoCode.save();

    res.status(200).json({
      success: true,
      message: 'Promo code updated successfully',
      promoCode
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete promo code (admin only)
export const deletePromoCode = async (req, res) => {
  try {
    const { id } = req.params;

    const promoCode = await PromoCode.findByIdAndDelete(id);

    if (!promoCode) {
      return res.status(404).json({
        success: false,
        message: 'Promo code not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Promo code deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get available promo codes for user
export const getAvailablePromoCodes = async (req, res) => {
  try {
    const promoCodes = await PromoCode.find({
      isActive: true,
      validFrom: { $lte: new Date() },
      validTill: { $gte: new Date() }
    })
      .select('code discount description discountType minOrderValue')
      .limit(10);

    res.status(200).json({
      success: true,
      count: promoCodes.length,
      promoCodes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Record promo code usage
export const recordPromoUsage = async (code) => {
  try {
    const promoCode = await PromoCode.findOneAndUpdate(
      { code: code.toUpperCase() },
      { $inc: { usedCount: 1 } },
      { new: true }
    );
    return promoCode;
  } catch (error) {
    console.error('Error recording promo usage:', error);
    return null;
  }
};
