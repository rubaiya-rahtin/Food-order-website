// Success response
export const successResponse = (res, statusCode, message, data = null) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

// Error response
export const errorResponse = (res, statusCode, message, error = null) => {
  const response = {
    success: false,
    message
  };
  
  if (process.env.NODE_ENV === 'development' && error) {
    response.error = error;
  }
  
  return res.status(statusCode).json(response);
};

// Paginated response
export const paginatedResponse = (res, statusCode, data, total, page, limit, message = 'Data retrieved successfully') => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit),
      hasNextPage: parseInt(page) < Math.ceil(total / limit),
      hasPrevPage: parseInt(page) > 1
    }
  });
};

// Data response with meta
export const dataResponse = (res, statusCode, data, meta = null, message = 'Success') => {
  const response = {
    success: true,
    message,
    data
  };
  
  if (meta) {
    response.meta = meta;
  }
  
  return res.status(statusCode).json(response);
};

// Count response
export const countResponse = (res, statusCode, count, message = 'Data retrieved successfully') => {
  return res.status(statusCode).json({
    success: true,
    message,
    count,
    data: []
  });
};

// Created response
export const createdResponse = (res, data, message = 'Created successfully') => {
  return res.status(201).json({
    success: true,
    message,
    data
  });
};

// Updated response
export const updatedResponse = (res, data, message = 'Updated successfully') => {
  return res.status(200).json({
    success: true,
    message,
    data
  });
};

// Deleted response
export const deletedResponse = (res, message = 'Deleted successfully') => {
  return res.status(200).json({
    success: true,
    message
  });
};

// Not found response
export const notFoundResponse = (res, message = 'Resource not found') => {
  return res.status(404).json({
    success: false,
    message
  });
};

// Unauthorized response
export const unauthorizedResponse = (res, message = 'Unauthorized access') => {
  return res.status(401).json({
    success: false,
    message
  });
};

// Forbidden response
export const forbiddenResponse = (res, message = 'Forbidden') => {
  return res.status(403).json({
    success: false,
    message
  });
};

// Bad request response
export const badRequestResponse = (res, message = 'Bad request', errors = null) => {
  const response = {
    success: false,
    message
  };
  
  if (errors) {
    response.errors = errors;
  }
  
  return res.status(400).json(response);
};

// Conflict response
export const conflictResponse = (res, message = 'Conflict') => {
  return res.status(409).json({
    success: false,
    message
  });
};

// Server error response
export const serverErrorResponse = (res, message = 'Internal server error', error = null) => {
  const response = {
    success: false,
    message
  };
  
  if (process.env.NODE_ENV === 'development' && error) {
    response.error = error;
  }
  
  return res.status(500).json(response);
};
