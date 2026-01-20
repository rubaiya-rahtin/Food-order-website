// App Constants

export const APP_CONSTANTS = {
  // Server
  DEFAULT_PORT: 4000,
  DEFAULT_ENVIRONMENT: 'development',
  
  // Database
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
  DEFAULT_PAGE: 1,
  
  // Authentication
  JWT_EXPIRE: '7d',
  PASSWORD_MIN_LENGTH: 6,
  
  // Food Categories
  FOOD_CATEGORIES: [
    'Salad',
    'Rolls',
    'Deserts',
    'Sandwich',
    'Cake',
    'Pure Veg',
    'Pasta',
    'Noodles'
  ],
  
  // Order Status
  ORDER_STATUS: {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    PREPARING: 'preparing',
    READY: 'ready',
    OUT_FOR_DELIVERY: 'out-for-delivery',
    DELIVERED: 'delivered',
    CANCELLED: 'cancelled'
  },
  
  // Payment Status
  PAYMENT_STATUS: {
    PENDING: 'pending',
    COMPLETED: 'completed',
    FAILED: 'failed',
    REFUNDED: 'refunded'
  },
  
  // Payment Methods
  PAYMENT_METHODS: [
    'card',
    'cash',
    'paypal',
    'stripe'
  ],
  
  // Discount Types
  DISCOUNT_TYPES: {
    PERCENTAGE: 'percentage',
    FIXED: 'fixed'
  },
  
  // Default Values
  DEFAULT_RATING: 4.5,
  DEFAULT_PREPARATION_TIME: 30,
  DEFAULT_DELIVERY_FEE: 2,
  FREE_DELIVERY_THRESHOLD: 50,
  
  // Rating Range
  MIN_RATING: 1,
  MAX_RATING: 5,
  
  // Review
  MIN_COMMENT_LENGTH: 5,
  MAX_COMMENT_LENGTH: 1000,
  
  // Error Messages
  ERRORS: {
    INVALID_CREDENTIALS: 'Invalid email or password',
    USER_NOT_FOUND: 'User not found',
    USER_ALREADY_EXISTS: 'User already exists with this email',
    UNAUTHORIZED: 'Not authorized to access this resource',
    FORBIDDEN: 'Forbidden access',
    INVALID_TOKEN: 'Invalid token',
    TOKEN_EXPIRED: 'Token has expired',
    FOOD_NOT_FOUND: 'Food item not found',
    ORDER_NOT_FOUND: 'Order not found',
    CART_EMPTY: 'Cart is empty',
    INVALID_QUANTITY: 'Invalid quantity',
    PAYMENT_FAILED: 'Payment failed',
    PROMO_NOT_FOUND: 'Promo code not found',
    PROMO_EXPIRED: 'Promo code has expired',
    PROMO_LIMIT_REACHED: 'Promo code usage limit reached'
  },
  
  // Success Messages
  SUCCESS: {
    USER_REGISTERED: 'User registered successfully',
    LOGIN_SUCCESS: 'Logged in successfully',
    LOGOUT_SUCCESS: 'Logged out successfully',
    PROFILE_UPDATED: 'Profile updated successfully',
    PASSWORD_CHANGED: 'Password changed successfully',
    FOOD_CREATED: 'Food created successfully',
    FOOD_UPDATED: 'Food updated successfully',
    FOOD_DELETED: 'Food deleted successfully',
    CART_UPDATED: 'Cart updated successfully',
    ORDER_CREATED: 'Order created successfully',
    ORDER_CANCELLED: 'Order cancelled successfully',
    REVIEW_ADDED: 'Review added successfully',
    REVIEW_UPDATED: 'Review updated successfully',
    REVIEW_DELETED: 'Review deleted successfully',
    PAYMENT_SUCCESSFUL: 'Payment successful',
    PROMO_APPLIED: 'Promo code applied successfully'
  },
  
  // Email Templates
  EMAIL_TEMPLATES: {
    ORDER_CONFIRMATION: 'orderConfirmation',
    ORDER_STATUS_UPDATE: 'orderStatusUpdate',
    WELCOME: 'welcome',
    PASSWORD_RESET: 'passwordReset',
    REVIEW_REMINDER: 'reviewReminder',
    PROMOTION: 'promotion'
  },
  
  // HTTP Status Codes
  STATUS_CODES: {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_ERROR: 500
  },
  
  // Rate Limiting
  RATE_LIMIT: {
    MAX_REQUESTS: 100,
    WINDOW_MS: 15 * 60 * 1000 // 15 minutes
  },
  
  // API Endpoints
  API_ENDPOINTS: {
    AUTH: '/api/auth',
    FOOD: '/api/food',
    CART: '/api/cart',
    ORDERS: '/api/orders',
    USER: '/api/user',
    PAYMENT: '/api/payment',
    ADMIN: '/api/admin',
    REVIEWS: '/api/reviews',
    PROMO: '/api/promo',
    HEALTH: '/api/health'
  }
};

// Export individual constants for easier access
export const ORDER_STATUS = APP_CONSTANTS.ORDER_STATUS;
export const PAYMENT_STATUS = APP_CONSTANTS.PAYMENT_STATUS;
export const PAYMENT_METHODS = APP_CONSTANTS.PAYMENT_METHODS;
export const FOOD_CATEGORIES = APP_CONSTANTS.FOOD_CATEGORIES;
export const ERROR_MESSAGES = APP_CONSTANTS.ERRORS;
export const SUCCESS_MESSAGES = APP_CONSTANTS.SUCCESS;
