export class AppError extends Error {
  constructor(message, code, details = null) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.details = details;
  }
}

export const handleError = (error, context = '') => {
  if (error instanceof AppError) {
    console.error(`[${context}] ${error.code}:`, error.message, error.details);
    return {
      message: error.message,
      code: error.code,
      details: error.details
    };
  }
  
  console.error(`[${context}] Unexpected error:`, error);
  return {
    message: error.message || 'An unexpected error occurred',
    code: 'UNKNOWN_ERROR',
    details: null
  };
};

export const withErrorHandler = (fn, context) => {
  return async (...args) => {
    try {
      return await fn(...args);
    } catch (error) {
      return handleError(error, context);
    }
  };
};

export const getErrorMessage = (error) => {
  if (typeof error === 'string') return error;
  if (error.message) return error.message;
  return 'An unexpected error occurred';
};