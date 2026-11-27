import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

export const deviceService = {
  isIOS: Platform.OS === 'ios',
  isAndroid: Platform.OS === 'android',
  screenWidth: width,
  screenHeight: height,
  isSmallScreen: width < 375,
  isTablet: width >= 768,

  getPlatform(): string {
    return Platform.OS;
  },

  getSystemVersion(): string | number {
    return Platform.Version;
  },
};

export default deviceService;
