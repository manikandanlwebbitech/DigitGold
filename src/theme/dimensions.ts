import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

export const dimensions = {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
  isSmallDevice: SCREEN_WIDTH < 375,
  isMediumDevice: SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 414,
  isLargeDevice: SCREEN_WIDTH >= 414,
  isTablet: SCREEN_WIDTH >= 768,

  scale: (size: number): number => (SCREEN_WIDTH / BASE_WIDTH) * size,
  verticalScale: (size: number): number => (SCREEN_HEIGHT / BASE_HEIGHT) * size,
  moderateScale: (size: number, factor = 0.5): number => {
    const s = (SCREEN_WIDTH / BASE_WIDTH) * size;
    return size + (s - size) * factor;
  },
  responsiveFontSize: (size: number): number => {
    const s = (SCREEN_WIDTH / BASE_WIDTH) * size;
    const scaled = size + (s - size) * 0.4;
    const fontScale = PixelRatio.getFontScale();
    return Math.round(scaled / Math.min(fontScale, 1.3));
  },
};

export const {
  scale,
  verticalScale,
  moderateScale,
  responsiveFontSize,
} = dimensions;

export default dimensions;
