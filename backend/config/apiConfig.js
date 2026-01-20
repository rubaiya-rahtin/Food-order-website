// API Configuration and Setup

export const apiConfig = {
  // API Version
  version: 'v1',
  
  // API Base URL
  baseUrl: process.env.NODE_ENV === 'production' 
    ? 'https://api.foodhub.com'
    : 'http://localhost:4000',
  
  // Pagination Config
  pagination: {
    defaultPage: 1,
    defaultLimit: 10,
    maxLimit: 100,
    minLimit: 1
  },
  
  // Cache Config
  cache: {
    enabled: true,
    ttl: 3600, // 1 hour in seconds
    prefix: 'foodhub:'
  },
  
  // Request Config
  request: {
    timeout: 30000, // 30 seconds
    maxRetries: 3,
    retryDelay: 1000 // 1 second
  },
  
  // File Upload Config
  upload: {
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedImageTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    uploadDir: 'uploads/',
    allowedImageExtensions: ['.jpg', '.jpeg', '.png', '.gif', '.webp']
  },
  
  // Stripe Config
  stripe: {
    version: '2020-08-27',
    maxNetworkRetries: 2
  },
  
  // Email Config
  email: {
    from: process.env.EMAIL_USER || 'noreply@foodhub.com',
    replyTo: 'support@foodhub.com',
    maxAttempts: 3
  },
  
  // Validation Config
  validation: {
    emailPattern: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
    phonePattern: /^[0-9]{10}$/,
    passwordMinLength: 6,
    nameMinLength: 2,
    nameMaxLength: 50,
    priceMin: 0,
    quantityMin: 1,
    ratingMin: 1,
    ratingMax: 5
  },
  
  // Security Config
  security: {
    bcryptRounds: 10,
    jwtExpire: process.env.JWT_EXPIRE || '7d',
    jwtRefreshExpire: '30d',
    tokenBlacklist: true,
    rateLimitEnabled: true,
    rateLimitMax: 100,
    rateLimitWindow: 15 * 60 * 1000 // 15 minutes
  },
  
  // Logging Config
  logging: {
    enabled: true,
    level: process.env.LOG_LEVEL || 'info',
    format: 'json',
    timestamp: true,
    maxSize: '20m',
    maxFiles: 14 // Keep logs for 2 weeks
  },
  
  // CORS Config
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    exposedHeaders: ['Content-Range', 'X-Content-Range'],
    maxAge: 86400 // 24 hours
  },
  
  // Delivery Config
  delivery: {
    baseFee: 2,
    freeDeliveryThreshold: 50,
    maxDistance: 50, // km
    avgSpeedKmPerHour: 25
  },
  
  // Order Config
  order: {
    defaultPrepTime: 30, // minutes
    maxPrepTime: 120, // minutes
    cancellationWindow: 5, // minutes from order creation
    defaultDeliveryTime: 30 // minutes
  },
  
  // Promo Code Config
  promo: {
    maxPromoCodeLength: 20,
    defaultValidityDays: 30,
    maxDiscountPercentage: 100,
    minOrderValueForPromo: 0
  },
  
  // Report Config
  reports: {
    allowedFormats: ['json', 'csv', 'pdf'],
    defaultFormat: 'json',
    defaultDateRange: 30 // days
  }
};

// Export helper functions
export const getConfig = (path) => {
  const keys = path.split('.');
  let value = apiConfig;
  
  for (const key of keys) {
    value = value[key];
    if (!value) return undefined;
  }
  
  return value;
};

// Get pagination config
export const getPaginationConfig = () => apiConfig.pagination;

// Get cache config
export const getCacheConfig = () => apiConfig.cache;

// Get validation config
export const getValidationConfig = () => apiConfig.validation;

// Get security config
export const getSecurityConfig = () => apiConfig.security;

// Is production
export const isProduction = () => process.env.NODE_ENV === 'production';

// Is development
export const isDevelopment = () => process.env.NODE_ENV === 'development';

export default apiConfig;
