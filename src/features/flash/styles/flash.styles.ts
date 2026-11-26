/**
 * DigitGold - Flash / Splash Screen Styles
 */

import { StyleSheet, Dimensions } from 'react-native';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Dark plum background color that matches the Flash.png image palette seamlessly
export const FLASH_BG_COLOR = '#1A0025';

export const flashStyles = StyleSheet.create({
  rootOverlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 9999,
    backgroundColor: FLASH_BG_COLOR,
  },
  container: {
    flex: 1,
    backgroundColor: FLASH_BG_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  contentWrapper: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: moderateScale(48),
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: moderateScale(24),
  },
  taglineContainer: {
    alignItems: 'center',
  },
  taglineText: {
    fontSize: responsiveFontSize(11),
    letterSpacing: 2.2,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.65)',
    textTransform: 'uppercase',
  },
  skipHint: {
    marginTop: moderateScale(8),
    fontSize: responsiveFontSize(10),
    color: 'rgba(255, 255, 255, 0.35)',
    letterSpacing: 0.8,
  },
});
