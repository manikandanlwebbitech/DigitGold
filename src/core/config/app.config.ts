import { ENV } from './env';

export const APP_CONFIG = {
  name: 'DigitGold',
  displayName: 'DigitGold',
  version: '1.0.0',
  buildNumber: '1',
  supportEmail: 'support@digitgold.com',
  supportPhone: '+91 8248212154',
  websiteUrl: 'https://digitgold.com',
  termsUrl: 'https://digitgold.com/terms',
  privacyUrl: 'https://digitgold.com/privacy',
  environment: __DEV__ ? 'development' : 'production',
  api: {
    baseUrl: ENV.BASE_API_URL,
    timeoutMs: ENV.REQUEST_TIMEOUT_MS,
    goldPriceUrl: ENV.GOLD_PRICE_API_URL,
  },
} as const;

export default APP_CONFIG;
