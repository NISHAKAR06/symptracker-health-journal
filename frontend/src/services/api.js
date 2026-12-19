import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || '';

export const apiClient = axios.create({
  baseURL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Extract a safe, human-readable error message from any Axios or runtime error.
 */
export function getApiErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (!error) return fallback;

  if (error.response) {
    const { status, data } = error.response;

    if (data && Array.isArray(data.errors) && data.errors.length > 0) {
      return data.errors.map((e) => e.message).join(' ');
    }

    if (data && typeof data.detail === 'string' && data.detail.trim()) {
      return data.detail;
    }

    if (status === 422) {
      return 'Invalid input. Please check the form values and try again.';
    }
    if (status === 404) {
      return 'The requested resource could not be found.';
    }
    if (status >= 500) {
      return 'The server encountered an error. Please try again shortly.';
    }
    return fallback;
  }

  if (error.request) {
    if (error.code === 'ECONNABORTED') {
      return 'The request timed out. Please verify the API server is responding.';
    }
    return 'Unable to reach the Symptora server. Please check that the backend is running.';
  }

  return error.message || fallback;
}

