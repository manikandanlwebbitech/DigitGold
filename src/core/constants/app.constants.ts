export const APP_CONSTANTS = {
  GOLD: {
    PURITY_24K: '24K (99.9% Pure Gold)',
    PURITY_22K: '22K (91.6% Pure Gold)',
    PURITY_18K: '18K (75.0% Pure Gold)',
    DEFAULT_LIVE_RATE_PER_GRAM: 7240,
    GST_PERCENTAGE: 0.03, // 3%
    MIN_PURCHASE_AMOUNT: 10,
    MAX_PURCHASE_AMOUNT: 500000,
  },
  ANIMATION: {
    DEFAULT_DURATION_MS: 300,
  },
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 15,
  },
} as const;

export default APP_CONSTANTS;
