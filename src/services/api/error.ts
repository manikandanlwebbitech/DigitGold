/**
 * DigitGold - API Error Handling & Normalization
 */

export interface ApiError {
  message: string;
  statusCode?: number;
  errors?: Record<string, string[]>;
  raw?: any;
}

export function parseApiError(error: any): ApiError {
  if (!error) {
    return { message: 'An unexpected error occurred. Please try again.' };
  }

  // Axios error with response from backend
  if (error.response) {
    const status = error.response.status;
    const data = error.response.data;

    let message = 'Request failed. Please try again.';

    if (typeof data === 'string') {
      message = data;
    } else if (data?.message) {
      message = data.message;
    } else if (data?.msg) {
      message = data.msg;
    } else if (data?.errors && typeof data.errors === 'object') {
      const keys = Object.keys(data.errors);
      if (keys.length > 0) {
        const firstVal = data.errors[keys[0]];
        message = Array.isArray(firstVal) ? firstVal[0] : String(firstVal);
      }
    } else if (data?.error) {
      message = typeof data.error === 'string' ? data.error : JSON.stringify(data.error);
    } else if (status === 401) {
      message = 'Session expired or invalid. Please login again.';
    } else if (status === 404) {
      message = 'API resource not found.';
    } else if (status >= 500) {
      message = 'Server encountered an issue. Please try again later.';
    }

    return {
      message,
      statusCode: status,
      errors: data?.errors,
      raw: data,
    };
  }

  // Network error (no response received)
  if (error.request) {
    return {
      message: 'Unable to connect to server. Please check your network connection.',
      statusCode: 0,
      raw: error,
    };
  }

  // Client side error
  return {
    message: error.message || 'Something went wrong.',
    raw: error,
  };
}
