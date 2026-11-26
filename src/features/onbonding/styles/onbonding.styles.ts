/**
 * DigitGold - Onboarding Screen Styles
 * Pixel-perfect implementation matching the latest reference template:
 * Diagonal/angled cut seam, dual-color headline (Plum + Gold),
 * plum pill Next button with gold text, and BIS Hallmarked trust footnote.
 */

import { StyleSheet } from 'react-native';
import {
  moderateScale,
  verticalScale,
  responsiveFontSize,
  device,
} from '../../../utils/responsive';
import { imperialColors, imperialShadows } from '../../../designs/imperialTheme';

export const ONBOARDING_PURPLE_PRIMARY = '#2E021F';
export const ONBOARDING_PURPLE_ACCENT = '#4A075E';
export const ONBOARDING_GOLD_ACCENT = '#C8973E';

export const onbondingStyles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: '#1E0427',
  },

  // Top Image Section
  topImageSection: {
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#1E0427',
  },
  carouselScroll: {
    flex: 1,
  },
  slideImageWrapper: {
    height: '100%',
    position: 'relative',
  },
  slideImage: {
    width: '100%',
    height: '100%',
  },

  // Top Bar Overlay
  topHeaderOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: moderateScale(20),
  },
  ringLogoCircle: {
    width: moderateScale(28),
    height: moderateScale(28),
    borderRadius: moderateScale(14),
    borderWidth: 2,
    borderColor: '#FED65B',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  ringInnerDot: {
    width: moderateScale(5),
    height: moderateScale(5),
    borderRadius: moderateScale(2.5),
    backgroundColor: '#FFFFFF',
  },
  skipButton: {
    paddingVertical: verticalScale(6),
    paddingHorizontal: moderateScale(14),
  },
  skipText: {
    fontSize: responsiveFontSize(14),
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },

  // Slanted / Diagonal Seam
  diagonalSeamWrapper: {
    width: '100%',
    position: 'relative',
    zIndex: 10,
  },

  // Bottom Content Card
  bottomCardContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: moderateScale(28),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardMainContent: {
    width: '100%',
    alignItems: 'center',
    paddingTop: verticalScale(10),
  },

  // Headlines
  headlineTop: {
    fontSize: responsiveFontSize(device.isSmallDevice ? 28 : 32),
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    letterSpacing: -0.4,
  },
  diamondGlyphWrapper: {
    marginVertical: verticalScale(6),
    alignItems: 'center',
    justifyContent: 'center',
  },
  headlineBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headlinePlum: {
    fontSize: responsiveFontSize(device.isSmallDevice ? 28 : 32),
    fontWeight: '800',
    color: ONBOARDING_PURPLE_PRIMARY,
    letterSpacing: -0.4,
  },
  headlineGold: {
    fontSize: responsiveFontSize(device.isSmallDevice ? 28 : 32),
    fontWeight: '800',
    color: ONBOARDING_GOLD_ACCENT,
    letterSpacing: -0.4,
  },

  // Description
  descriptionText: {
    fontSize: responsiveFontSize(13),
    color: '#716B76',
    textAlign: 'center',
    lineHeight: verticalScale(20),
    marginTop: verticalScale(10),
    maxWidth: moderateScale(260),
  },

  // Pagination
  paginationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: verticalScale(20),
    marginBottom: verticalScale(16),
  },
  dot: {
    height: moderateScale(6),
    borderRadius: moderateScale(3),
    marginHorizontal: moderateScale(3),
  },
  dotActive: {
    width: moderateScale(24),
    backgroundColor: ONBOARDING_PURPLE_PRIMARY,
  },
  dotInactive: {
    width: moderateScale(6),
    backgroundColor: '#E5E7EB',
  },

  // Action Button Section
  actionsWrapper: {
    width: '100%',
    alignItems: 'center',
    marginBottom: verticalScale(12),
  },
  nextButton: {
    width: '100%',
    height: moderateScale(device.isSmallDevice ? 48 : 52),
    borderRadius: moderateScale(26),
    backgroundColor: ONBOARDING_PURPLE_PRIMARY,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(8),
    ...imperialShadows.buttonPrimary,
  },
  nextButtonText: {
    fontSize: responsiveFontSize(16),
    fontWeight: '700',
    color: '#FFE088',
    letterSpacing: 0.2,
  },
  nextArrowBox: {
    marginLeft: moderateScale(2),
  },

  // Trust Footnote
  trustFootnoteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(5),
    marginTop: verticalScale(12),
  },
  trustFootnoteText: {
    fontSize: responsiveFontSize(10.5),
    fontWeight: '500',
    color: '#8E8E93',
  },

  // Compatibility styles for previous imports
  loginButton: {
    width: '100%',
    height: moderateScale(device.isSmallDevice ? 48 : 52),
    borderRadius: moderateScale(26),
    backgroundColor: ONBOARDING_PURPLE_PRIMARY,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(8),
    ...imperialShadows.buttonPrimary,
  },
  loginButtonText: {
    fontSize: responsiveFontSize(16),
    fontWeight: '700',
    color: '#FFE088',
    letterSpacing: 0.2,
  },
  loginArrowIcon: {
    marginLeft: moderateScale(4),
  },
  signUpButton: {
    width: '100%',
    height: moderateScale(device.isSmallDevice ? 48 : 52),
    borderRadius: moderateScale(26),
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: ONBOARDING_PURPLE_PRIMARY,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: verticalScale(8),
  },
  signUpButtonText: {
    fontSize: responsiveFontSize(16),
    fontWeight: '700',
    color: ONBOARDING_PURPLE_PRIMARY,
    letterSpacing: 0.2,
  },
  buttonsContainer: {
    width: '100%',
  },
});
