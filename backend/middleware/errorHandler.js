export const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  
  console.error(`[${new Date().toISOString()}] Error:`, {
    name: err.name,
    message: err.message,
    statusCode: err.statusCode,
    path: req.path,
    method: req.method
  });

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors)
      .map(val => val.message)
      .join(', ');
    return res.status(400).json({ 
      message, 
      status: false,
      error: 'ValidationError'
    });
  }

  // Mongoose cast error (invalid ID format)
  if (err.name === 'CastError') {
    return res.status(400).json({
      message: `Invalid ${err.kind}: ${err.value}`,
      status: false,
      error: 'CastError'
    });
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    const message = `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`;
    return res.status(400).json({ 
      message, 
      status: false,
      error: 'DuplicateKeyError'
    });
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ 
      message: 'Invalid or malformed token', 
      status: false,
      error: 'JsonWebTokenError'
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ 
      message: 'Token has expired. Please login again', 
      status: false,
      error: 'TokenExpiredError'
    });
  }

  // Mongoose missing field error
  if (err.message.includes('required')) {
    return res.status(400).json({
      message: err.message,
      status: false,
      error: 'RequiredFieldError'
    });
  }

  // Stripe errors
  if (err.type && err.type.startsWith('StripeError')) {
    return res.status(400).json({
      message: err.message,
      status: false,
      error: 'StripeError'
    });
  }

  // Default error
  const response = {
    message: err.message || 'Internal Server Error',
    status: false
  };

  // Include stack trace in development
  if (process.env.NODE_ENV === 'development') {
    response.stack = err.stack;
    response.error = err.name;
  }

  res.status(err.statusCode).json(response);
};

// Async error wrapper
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
