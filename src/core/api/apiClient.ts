import axios from 'axios';
import { ENV } from '../config/env';
import { attachApiInterceptors } from './interceptors';

export const apiClient = axios.create({
  baseURL: ENV.BASE_API_URL,
  timeout: ENV.REQUEST_TIMEOUT_MS,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
});

attachApiInterceptors(apiClient);

export default apiClient;
