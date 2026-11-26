/** Build-time configuration injected from the local .env file by Babel. */
declare const __BASE_URL__: string | undefined;
declare const __GOLD_PRICE_API_URL__: string | undefined;
declare const process: { env?: Record<string, string | undefined> } | undefined;

/**
 * DigitGold - Environment Configuration
 * Base API URL is extracted from the .env file with safe fallback.
 * It will never throw or crash the app on startup.
 */
export const DEFAULT_BASE_API_URL = 'http://192.168.0.108:8000/api';

const rawBaseUrl =
  (typeof __BASE_URL__ === 'string' && __BASE_URL__.trim()) ||
  (typeof process !== 'undefined' && process?.env?.BASE_URL?.trim()) ||
  DEFAULT_BASE_API_URL;

const cleanBaseUrl = (rawBaseUrl || DEFAULT_BASE_API_URL).replace(/\/+$/, '');
const authLoginEndpoint = '/login';

export const ENV = {
  BASE_API_URL: cleanBaseUrl,
  GOLD_PRICE_API_URL:
    typeof __GOLD_PRICE_API_URL__ === 'string' && __GOLD_PRICE_API_URL__.trim()
      ? __GOLD_PRICE_API_URL__.trim()
      : 'https://api.dharun.dev/v1/bullion',
  AUTH_LOGIN_ENDPOINT: authLoginEndpoint,
  AUTH_LOGIN_URL: `${cleanBaseUrl}${authLoginEndpoint}`,
  REQUEST_TIMEOUT_MS: 15000,
};

export default ENV;
