/**
 * DigitGold - Imperial Gold Reserve Design System
 * Extracted directly from DESIGN.md specification
 */

export const imperialColors = {
  // Surface tokens
  surface: '#FAF9F5', // warm ivory / linen
  surfaceDim: '#DBDCD6',
  surfaceBright: '#FAF9F5',
  surfaceContainerLowest: '#FFFFFF',
  surfaceContainerLow: '#e3e3e3',
  surfaceContainer: '#EFEEEA',
  surfaceContainerHigh: '#E9E8E4',
  surfaceContainerHighest: '#E3E2DF',

  // Text / On-Surface tokens
  onSurface: '#1B1C1A',
  onSurfaceVariant: '#514349',
  inverseSurface: '#2F312E',
  inverseOnSurface: '#F2F1ED',

  // Outlines
  outline: '#837379',
  outlineVariant: '#D5C2C8',

  // Primary: Rich Imperial Plum / Aubergine
  primary: '#0C0006',
  primaryContainer: '#3B0728', // Core Brand Plum
  primaryDark: '#240019',
  primaryDeep: '#160010',
  onPrimary: '#FFFFFF',
  onPrimaryContainer: '#B66F93',
  primaryFixed: '#FFD8E8',
  primaryFixedDim: '#FFAFD6',
  onPrimaryFixed: '#390526',
  onPrimaryFixedVariant: '#6E3253',

  // Secondary: Warm Metallic Bullion Gold
  secondary: '#735C00',
  secondaryContainer: '#FED65B', // Radiant Gold
  onSecondary: '#FFFFFF',
  onSecondaryContainer: '#745C00',
  secondaryFixed: '#FFE088',
  secondaryFixedDim: '#E9C349',
  onSecondaryFixed: '#241A00',
  onSecondaryFixedVariant: '#574500',

  // Gold Accents
  goldBullion: '#D4AF37',
  goldSpark: '#F59E0B',
  goldDark: '#B45309',

  // Status & Feedback
  success: '#15803D',
  successContainer: '#ECFDF5',
  warning: '#D97706',
  warningContainer: '#FEF3C7',
  error: '#BA1A1A',
  errorContainer: '#FFDAD6',
} as const;

export const imperialGradients = {
  heroCard: ['#3B0728', '#240019', '#160010'] as const,
  goldSparkline: ['#FFAFD6', '#FFE088', '#FED65B'] as const,
  goldProgressBar: ['#FFE088', '#FED65B', '#735C00'] as const,
  presetCardSelected: ['#FFFFFF', '#FFF7E6'] as const,
  vaultBanner: ['#3B0728', '#2D1900'] as const,
};

export const imperialShadows = {
  card: {
    elevation: 0,
    shadowOpacity: 0,
  },
  cardHover: {
    elevation: 0,
    shadowOpacity: 0,
  },
  heroBanner: {
    elevation: 0,
    shadowOpacity: 0,
  },
  buttonPrimary: {
    elevation: 0,
    shadowOpacity: 0,
  },
};
