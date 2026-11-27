import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { secureToken } from '../../services/storage/secureToken';
import { parseApiError } from './apiError';

export function attachApiInterceptors(client: AxiosInstance): void {
  client.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      try {
        const token = await secureToken.getToken();
        if (token && config.headers) config.headers.Authorization = `Bearer ${token}`;
      } catch (error) {
        console.warn('[ApiClient] Failed to attach authorization token:', error);
      }
      return config;
    },
    (error) => Promise.reject(parseApiError(error)),
  );

  client.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(parseApiError(error)),
  );
}
