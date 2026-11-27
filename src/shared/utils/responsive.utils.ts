import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

export const scale = (size: number): number => {
  return (SCREEN_WIDTH / BASE_WIDTH) * size;
};

export const verticalScale = (size: number): number => {
  return (SCREEN_HEIGHT / BASE_HEIGHT) * size;
};

export const moderateScale = (size: number, factor = 0.5): number => {
  return size + (scale(size) - size) * factor;
};

export const responsiveFontSize = (size: number): number => {
  const scaledSize = moderateScale(size, 0.4);
  const fontScale = PixelRatio.getFontScale();
  return Math.round(scaledSize / Math.min(fontScale, 1.3));
};

export const widthPercentage = (percentage: number): number => {
  return (SCREEN_WIDTH * percentage) / 100;
};

export const heightPercentage = (percentage: number): number => {
  return (SCREEN_HEIGHT * percentage) / 100;
};

export const isSmallDevice = (): boolean => SCREEN_WIDTH < 375;
export const isTablet = (): boolean => SCREEN_WIDTH >= 768;
