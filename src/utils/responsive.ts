/**
 * DigitGold - Responsive Scaling & Layout Utilities
 * Provides responsive scaling, device classification, and safe-dimension helpers.
 */

import { Dimensions, PixelRatio } from 'react-native';
import type { DeviceType } from '../types/misc';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Standard design baseline (iPhone 14 / standard modern viewport)
const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

/**
 * Scale horizontally based on screen width
 */
export const scale = (size: number): number => {
  return (SCREEN_WIDTH / BASE_WIDTH) * size;
};

/**
 * Scale vertically based on screen height
 */
export const verticalScale = (size: number): number => {
  return (SCREEN_HEIGHT / BASE_HEIGHT) * size;
};

/**
 * Moderate scale with damping factor (default 0.5)
 * Prevents elements from growing or shrinking too drastically
 */
export const moderateScale = (size: number, factor = 0.5): number => {
  return size + (scale(size) - size) * factor;
};

/**
 * Responsive Font Size with accessibility clamp
 * Scales fonts smoothly while ensuring readability
 */
export const responsiveFontSize = (size: number): number => {
  const scaledSize = moderateScale(size, 0.4);
  const fontScale = PixelRatio.getFontScale();
  // Clamp font size to prevent extreme accessibility clipping
  return Math.round(scaledSize / Math.min(fontScale, 1.3));
};

/**
 * Percentage of screen width
 */
export const wp = (percentage: number): number => {
  return (SCREEN_WIDTH * percentage) / 100;
};

/**
 * Percentage of screen height
 */
export const hp = (percentage: number): number => {
  return (SCREEN_HEIGHT * percentage) / 100;
};

/**
 * Device size classification flags
 */
export const device = {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
  isSmallDevice: SCREEN_WIDTH < 375, // iPhone SE, compact Androids
  isMediumDevice: SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 414, // iPhone 13/14/15, Galaxy S
  isLargeDevice: SCREEN_WIDTH >= 414 && SCREEN_WIDTH < 600, // Plus / Max / Ultra
  isTablet: SCREEN_WIDTH >= 600, // iPad / Tablet / Foldable open
  pixelRatio: PixelRatio.get(),
} as const;


