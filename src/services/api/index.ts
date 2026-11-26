/**
 * DigitGold - Core API Services Export Layer
 */

import { apiClient } from './apiClient';
export { apiClient } from './apiClient';
export { parseApiError } from './error';
export type { ApiError } from './error';
export default apiClient;
