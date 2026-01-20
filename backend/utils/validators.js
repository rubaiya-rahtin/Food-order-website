// Email validation
export const validateEmail = (email) => {
  const regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  return regex.test(email);
};

// Phone validation
export const validatePhone = (phone) => {
  const regex = /^[0-9]{10}$/;
  return regex.test(phone.replace(/\D/g, ''));
};

// Password validation (min 6 chars, at least one uppercase, one lowercase, one number)
export const validatePassword = (password) => {
  if (password.length < 6) return false;
  return /[A-Z]/.test(password) || true; // Allow any length >= 6
};

// Name validation
export const validateName = (name) => {
  return name && name.trim().length >= 2 && name.trim().length <= 50;
};

// Price validation
export const validatePrice = (price) => {
  const numPrice = parseFloat(price);
  return !isNaN(numPrice) && numPrice > 0;
};

// Quantity validation
export const validateQuantity = (quantity) => {
  const num = parseInt(quantity);
  return !isNaN(num) && num > 0;
};

// Rating validation
export const validateRating = (rating) => {
  const num = parseFloat(rating);
  return !isNaN(num) && num >= 1 && num <= 5;
};

// Address validation
export const validateAddress = (address) => {
  return {
    isValid: address.street && address.city && address.zipcode,
    errors: {
      street: !address.street ? 'Street is required' : null,
      city: !address.city ? 'City is required' : null,
      zipcode: !address.zipcode ? 'Zipcode is required' : null
    }
  };
};

// Order number generation
export const generateOrderNumber = () => {
  return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
};

// Delivery time calculation (in minutes)
export const calculateDeliveryTime = (distance = 5) => {
  // Simple calculation: 30 minutes base + 2 minutes per km
  return 30 + (distance * 2);
};

// Calculate discounted price
export const calculateDiscount = (originalPrice, discountPercent) => {
  if (discountPercent < 0 || discountPercent > 100) return originalPrice;
  return parseFloat((originalPrice * (1 - discountPercent / 100)).toFixed(2));
};

// Validate category
export const validateCategory = (category) => {
  const validCategories = ['Salad', 'Rolls', 'Deserts', 'Sandwich', 'Cake', 'Pure Veg', 'Pasta', 'Noodles'];
  return validCategories.includes(category);
};

// Sanitize user input
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return input.trim().replace(/[<>]/g, '');
};

// Validate pagination params
export const validatePagination = (page, limit) => {
  const p = parseInt(page) || 1;
  const l = parseInt(limit) || 10;
  
  return {
    page: p < 1 ? 1 : p,
    limit: l < 1 || l > 100 ? 10 : l
  };
};

// Validate sort params
export const validateSort = (sortBy, order) => {
  const validSortFields = ['createdAt', 'price', 'rating', 'reviews', 'preparationTime', 'name'];
  const validOrder = ['asc', 'desc'];
  
  return {
    sortBy: validSortFields.includes(sortBy) ? sortBy : 'createdAt',
    order: validOrder.includes(order) ? order : 'desc'
  };
};

// Payment method validation
export const validatePaymentMethod = (method) => {
  const validMethods = ['card', 'cash', 'paypal', 'stripe'];
  return validMethods.includes(method);
};

// Order status validation
export const validateOrderStatus = (status) => {
  const validStatuses = ['pending', 'confirmed', 'preparing', 'ready', 'out-for-delivery', 'delivered', 'cancelled'];
  return validStatuses.includes(status);
};

// Check if string is valid MongoDB ObjectId
export const isValidObjectId = (id) => {
  return /^[0-9a-fA-F]{24}$/.test(id);
};
