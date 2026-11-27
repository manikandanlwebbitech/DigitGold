import { useWindowDimensions } from 'react-native';
import { dimensions } from '../../theme/dimensions';

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  return {
    width,
    height,
    isSmallDevice: width < 375,
    isMediumDevice: width >= 375 && width < 414,
    isLargeDevice: width >= 414,
    isTablet: width >= 768,
    scale: dimensions.scale,
    verticalScale: dimensions.verticalScale,
    moderateScale: dimensions.moderateScale,
    responsiveFontSize: dimensions.responsiveFontSize,
  };
}

export default useResponsive;
