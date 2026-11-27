/** API paths relative to the configured base URL. */
export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/login',
    LOGOUT: '/auth/logout',
    PROFILE: '/auth/profile',
  },
  SCHEMES: {
    LIST: '/scheme-types',
    TYPES: '/scheme-types',
    DETAILS: (id: string | number) => `/schemes/${id}`,
  },
  GOLD_RATES: '/gold-rates',
  BRANCHES: {
    LIST: '/branches',
    DETAILS: (id: string | number) => `/branches/${id}`,
  },
} as const;

export default ENDPOINTS;
