/**
 * DigitGold - Design System Responsive Typography
 */

import { TextStyle } from 'react-native';
import { responsiveFontSize } from '../utils/responsive';

export const fontSizes = {
  xxs: responsiveFontSize(10),
  xs: responsiveFontSize(11),
  sm: responsiveFontSize(12),
  md: responsiveFontSize(13),
  base: responsiveFontSize(14),
  body: responsiveFontSize(15),
  lg: responsiveFontSize(16),
  xl: responsiveFontSize(18),
  xxl: responsiveFontSize(20),
  h3: responsiveFontSize(22),
  h2: responsiveFontSize(24),
  h1: responsiveFontSize(28),
  display: responsiveFontSize(32),
  hero: responsiveFontSize(36),
} as const;

export const fontWeights = {
  light: '300',
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  heavy: '800',
  black: '900',
} as const;

export const lineHeights = {
  tight: responsiveFontSize(14),
  normal: responsiveFontSize(18),
  relaxed: responsiveFontSize(22),
  loose: responsiveFontSize(26),
  heading: responsiveFontSize(32),
  display: responsiveFontSize(38),
} as const;

export const typography: Record<string, TextStyle> = {
  hero: {
    fontSize: fontSizes.hero,
    fontWeight: fontWeights.heavy,
    lineHeight: lineHeights.display,
    letterSpacing: -0.5,
  },
  display: {
    fontSize: fontSizes.display,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.display,
    letterSpacing: -0.5,
  },
  h1: {
    fontSize: fontSizes.h1,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.heading,
    letterSpacing: -0.3,
  },
  h2: {
    fontSize: fontSizes.h2,
    fontWeight: fontWeights.bold,
    lineHeight: responsiveFontSize(28),
    letterSpacing: -0.2,
  },
  h3: {
    fontSize: fontSizes.h3,
    fontWeight: fontWeights.semibold,
    lineHeight: responsiveFontSize(26),
  },
  titleLarge: {
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.bold,
    lineHeight: responsiveFontSize(24),
  },
  titleMedium: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.semibold,
    lineHeight: responsiveFontSize(22),
  },
  bodyLarge: {
    fontSize: fontSizes.base,
    fontWeight: fontWeights.regular,
    lineHeight: responsiveFontSize(20),
  },
  bodyMedium: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.regular,
    lineHeight: responsiveFontSize(18),
  },
  bodySmall: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.regular,
    lineHeight: responsiveFontSize(16),
  },
  caption: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
    lineHeight: responsiveFontSize(14),
  },
  badge: {
    fontSize: fontSizes.xxs,
    fontWeight: fontWeights.bold,
    lineHeight: responsiveFontSize(12),
  },
  button: {
    fontSize: fontSizes.base,
    fontWeight: fontWeights.bold,
    lineHeight: responsiveFontSize(20),
    letterSpacing: 0.2,
  },
  chip: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    lineHeight: responsiveFontSize(16),
  },
} as const;

export type TypographyType = typeof typography;
export default typography;


