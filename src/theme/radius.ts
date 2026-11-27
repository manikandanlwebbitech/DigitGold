/**
 * DigitGold - Design System Border Radii
 */

export const radii = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 20,
  xxxl: 24,
  card: 16,
  sheet: 32,
  full: 9999,
} as const;

export type RadiiType = typeof radii;
export default radii;
