/**
 * DigitGold - Core Axios API Client
 * - Base URL: configured through .env
 * - Automatically attaches Bearer token from secure storage
 * - Automatically handles error normalization and 401 unauth
 */

import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { ENV } from '../../config/env';
import { secureToken } from '../storage/secureToken';
import { parseApiError } from './error';

export const apiClient: AxiosInstance = axios.create({
  baseURL: ENV.BASE_API_URL,
  timeout: ENV.REQUEST_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request Interceptor: Attach Bearer Token
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      const token = await secureToken.getToken();
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      console.warn('[ApiClient] Failed to attach authorization token:', e);
    }
    return config;
  },
  (error) => {
    return Promise.reject(parseApiError(error));
  }
);

// Response Interceptor: Format errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const parsed = parseApiError(error);
    return Promise.reject(parsed);
  }
);

export default apiClient;
