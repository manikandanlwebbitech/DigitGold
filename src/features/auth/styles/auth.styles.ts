/**
 * DigitGold - Auth Feature Styles
 * Fully Responsive Layout & Clean Spacing across All Device Form Factors
 */

import { StyleSheet } from 'react-native';
import {
  moderateScale,
  verticalScale,
  responsiveFontSize,
  device,
} from '../../../utils/responsive';

// Reference colors
export const AUTH_PRIMARY_COLOR = '#24062B';
export const AUTH_TEXT_MUTED = '#787486';
export const AUTH_INPUT_BG = '#F6F5FA';
export const AUTH_INPUT_BORDER = '#EAE7F2';
export const AUTH_INPUT_BORDER_FOCUSED = '#24062B';
export const AUTH_PLACEHOLDER_COLOR = '#9B97A6';

export const authStyles = StyleSheet.create({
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
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingHorizontal: moderateScale(device.isSmallDevice ? 18 : 24),
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingBottom: verticalScale(device.isSmallDevice ? 12 : 20),
    paddingHorizontal: moderateScale(device.isSmallDevice ? 18 : 24),
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
  },
  innerContainer: {
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  cardContainer: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    backgroundColor: 'transparent',
    borderRadius: 0,
    paddingHorizontal: moderateScale(device.isSmallDevice ? 14 : 20),
    paddingTop: moderateScale(device.isSmallDevice ? 6 : 10),
    paddingBottom: moderateScale(device.isSmallDevice ? 10 : 16),
    // Borders & Shadows completely removed as requested
    shadowOpacity: 0,
    elevation: 0,
    borderWidth: 0,
    borderColor: 'transparent',
    alignItems: 'center',
  },
  cardIllustrationWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 0,
  },
  topSection: {
    alignItems: 'center',
    paddingTop: verticalScale(device.isSmallDevice ? 12 : 24),
    marginBottom: verticalScale(device.isSmallDevice ? 8 : 14),
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: verticalScale(2),
  },
  appTitle: {
    fontSize: responsiveFontSize(device.isSmallDevice ? 21 : 24),
    fontWeight: '700',
    color: AUTH_PRIMARY_COLOR,
    marginTop: verticalScale(4),
    letterSpacing: -0.4,
  },
  headingSection: {
    alignItems: 'center',
    marginTop: verticalScale(device.isSmallDevice ? 4 : 8), // Clean tight gap between gold bars & Welcome Back!
    marginBottom: verticalScale(device.isSmallDevice ? 14 : 18),
    paddingHorizontal: moderateScale(10),
  },
  welcomeTitle: {
    fontSize: responsiveFontSize(device.isSmallDevice ? 20 : 23),
    fontWeight: '700',
    color: '#1B0924',
    letterSpacing: -0.3,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: responsiveFontSize(device.isSmallDevice ? 13 : 14),
    color: AUTH_TEXT_MUTED,
    marginTop: verticalScale(6),
    letterSpacing: 0.1,
    textAlign: 'center',
    lineHeight: responsiveFontSize(device.isSmallDevice ? 18 : 20),
  },
  formSection: {
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AUTH_INPUT_BG,
    borderWidth: 1.2,
    borderColor: AUTH_INPUT_BORDER,
    borderRadius: moderateScale(14),
    height: moderateScale(device.isSmallDevice ? 48 : 54),
    paddingHorizontal: moderateScale(16),
  },
  inputWrapperFocused: {
    borderColor: AUTH_INPUT_BORDER_FOCUSED,
    backgroundColor: '#FFFFFF',
  },
  inputIcon: {
    marginRight: moderateScale(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  textInput: {
    flex: 1,
    fontSize: responsiveFontSize(device.isSmallDevice ? 14 : 15),
    color: '#1B0924',
    paddingVertical: 0,
    fontWeight: '500',
  },
  buttonContainer: {
    marginTop: verticalScale(14),
    height: moderateScale(device.isSmallDevice ? 48 : 52),
    borderRadius: moderateScale(14),
    backgroundColor: AUTH_PRIMARY_COLOR,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  buttonText: {
    fontSize: responsiveFontSize(device.isSmallDevice ? 15 : 16),
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  errorText: {
    color: '#EF4444',
    fontSize: responsiveFontSize(12),
    marginTop: verticalScale(6),
    marginLeft: moderateScale(4),
  },
  legalSection: {
    alignItems: 'center',
    marginTop: verticalScale(device.isSmallDevice ? 20 : 36),
    paddingBottom: verticalScale(8),
    paddingHorizontal: moderateScale(16),
  },
  legalPrefixText: {
    fontSize: responsiveFontSize(12),
    color: '#8E8A9C',
    textAlign: 'center',
    lineHeight: responsiveFontSize(16),
  },
  legalLinkText: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: AUTH_PRIMARY_COLOR,
    marginTop: verticalScale(4),
    textAlign: 'center',
  },

  // OTP Verification specific styles
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: verticalScale(device.isSmallDevice ? 6 : 12),
    marginBottom: verticalScale(device.isSmallDevice ? 8 : 16),
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
  },
  backButton: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: AUTH_INPUT_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    maxWidth: 380,
    alignSelf: 'center',
    marginTop: verticalScale(device.isSmallDevice ? 16 : 24),
    marginBottom: verticalScale(device.isSmallDevice ? 14 : 20),
    paddingHorizontal: moderateScale(2),
  },
  otpBox: {
    borderRadius: moderateScale(12),
    borderWidth: 1.5,
    borderColor: AUTH_INPUT_BORDER,
    backgroundColor: AUTH_INPUT_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBoxFocused: {
    borderColor: '#EAB308',
    backgroundColor: '#FFFFFF',
  },
  otpBoxFilled: {
    borderColor: AUTH_PRIMARY_COLOR,
    backgroundColor: '#FAF9FC',
  },
  otpText: {
    fontSize: responsiveFontSize(device.isSmallDevice ? 18 : 20),
    fontWeight: '700',
    color: '#1B0924',
    textAlign: 'center',
  },
  resendSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(16),
    flexWrap: 'wrap',
  },
  resendPrompt: {
    fontSize: responsiveFontSize(13),
    color: AUTH_TEXT_MUTED,
  },
  resendAction: {
    fontSize: responsiveFontSize(13),
    fontWeight: '700',
    color: AUTH_PRIMARY_COLOR,
    marginLeft: moderateScale(6),
  },
  resendTimer: {
    fontSize: responsiveFontSize(13),
    fontWeight: '600',
    color: '#EAB308',
    marginLeft: moderateScale(6),
  },
});
