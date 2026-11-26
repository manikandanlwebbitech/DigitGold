/**
 * DigitGold - Welcome / Auth Landing Screen Styles
 * Matches media_1795418794169_2823947e.jpg with clean responsive metrics
 */

import { StyleSheet } from 'react-native';
import {
  moderateScale,
  verticalScale,
  responsiveFontSize,
  device,
} from '../../../../utils/responsive';

export const WELCOME_PRIMARY_PLUM = '#2E021F';
export const WELCOME_DIVIDER_LINE = '#E6DCED';
export const WELCOME_TEXT_MUTED = '#716B76';

export const welcomeStyles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    position: 'relative',
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  topImageSection: {
    width: '100%',
    position: 'relative',
    backgroundColor: '#1E0528',
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  bottomCardContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: moderateScale(device.isSmallDevice ? 20 : 28),
    justifyContent: 'space-between',
    paddingTop: verticalScale(device.isSmallDevice ? 8 : 16),
  },
  cardMainContent: {
    alignItems: 'center',
    width: '100%',
  },
  headlineTop: {
    fontSize: responsiveFontSize(device.isSmallDevice ? 24 : 27),
    fontWeight: '800',
    color: '#1B0924',
    letterSpacing: -0.4,
    textAlign: 'center',
  },
  headlineBottom: {
    fontSize: responsiveFontSize(device.isSmallDevice ? 22 : 25),
    fontWeight: '700',
    color: WELCOME_PRIMARY_PLUM,
    letterSpacing: -0.3,
    marginTop: verticalScale(2),
    textAlign: 'center',
  },
  diamondDividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: verticalScale(device.isSmallDevice ? 10 : 14),
    marginBottom: verticalScale(device.isSmallDevice ? 10 : 14),
    width: '100%',
  },
  dividerLine: {
    width: moderateScale(device.isSmallDevice ? 44 : 64),
    height: 1,
    backgroundColor: WELCOME_DIVIDER_LINE,
    marginHorizontal: moderateScale(10),
  },
  descriptionText: {
    fontSize: responsiveFontSize(device.isSmallDevice ? 13 : 14),
    color: WELCOME_TEXT_MUTED,
    textAlign: 'center',
    lineHeight: responsiveFontSize(device.isSmallDevice ? 19 : 22),
    maxWidth: 320,
    alignSelf: 'center',
  },
  buttonsWrapper: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
    marginTop: verticalScale(device.isSmallDevice ? 16 : 24),
  },
  primaryPillButton: {
    height: moderateScale(device.isSmallDevice ? 48 : 52),
    borderRadius: moderateScale(26),
    backgroundColor: WELCOME_PRIMARY_PLUM,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: verticalScale(12),
  },
  primaryButtonText: {
    fontSize: responsiveFontSize(device.isSmallDevice ? 15 : 16),
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.3,
    marginRight: moderateScale(8),
  },
  arrowIconBox: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryOutlineButton: {
    height: moderateScale(device.isSmallDevice ? 48 : 52),
    borderRadius: moderateScale(26),
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: WELCOME_PRIMARY_PLUM,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    fontSize: responsiveFontSize(device.isSmallDevice ? 15 : 16),
    fontWeight: '600',
    color: WELCOME_PRIMARY_PLUM,
    letterSpacing: 0.3,
  },
});
