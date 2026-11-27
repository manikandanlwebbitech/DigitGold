/**
 * DigitGold - Gold SIP Feature Styles (MVVM - View Layer)
 * Adheres strictly to Imperial Gold Reserve design tokens
 */

import { StyleSheet } from 'react-native';
import {
  moderateScale,
  verticalScale,
  responsiveFontSize,
} from '../../../../utils/responsive';
import {
  imperialColors,
  imperialShadows,
} from '../../../../designs/imperialTheme';

export const goldSipStyles = StyleSheet.create({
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
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: moderateScale(16),
    paddingBottom: verticalScale(40),
  },

  // Header
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(16),
    height: verticalScale(56),
    backgroundColor: 'transparent',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
  },
  backButton: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(19),
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: responsiveFontSize(17),
    fontWeight: '800',
    color: imperialColors.primaryContainer,
  },
  brandSubtitle: {
    fontSize: responsiveFontSize(10),
    fontWeight: '700',
    color: imperialColors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
  },
  iconBtn: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(19),
    backgroundColor: imperialColors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarRing: {
    width: moderateScale(34),
    height: moderateScale(34),
    borderRadius: moderateScale(17),
    borderWidth: 2,
    borderColor: imperialColors.secondaryContainer,
    overflow: 'hidden',
  },

  // Live Price Indicator Row
  livePriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: verticalScale(8),
    marginBottom: verticalScale(12),
  },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: imperialColors.secondaryFixed,
    paddingHorizontal: moderateScale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(20),
    gap: moderateScale(6),
  },
  livePulseDot: {
    width: moderateScale(6),
    height: moderateScale(6),
    borderRadius: moderateScale(3),
    backgroundColor: imperialColors.secondary,
  },
  livePillText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '800',
    color: imperialColors.onSecondaryFixed,
    textTransform: 'uppercase',
  },
  pureTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
  },
  pureText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '600',
    color: imperialColors.onSurfaceVariant,
  },

  // Banner Titles
  bannerContainer: {
    alignItems: 'center',
    marginBottom: verticalScale(14),
  },
  bannerEyebrow: {
    fontSize: responsiveFontSize(11),
    fontWeight: '800',
    color: imperialColors.secondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  bannerHeading: {
    fontSize: responsiveFontSize(22),
    fontWeight: '800',
    color: imperialColors.primaryContainer,
    textAlign: 'center',
    letterSpacing: -0.4,
  },
  bannerDesc: {
    fontSize: responsiveFontSize(13),
    color: imperialColors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: verticalScale(4),
    maxWidth: '90%',
  },

  // Hero Illustration Card
  heroCard: {
    backgroundColor: imperialColors.surfaceContainerLowest,
    borderRadius: moderateScale(20),
    padding: moderateScale(16),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    marginBottom: verticalScale(16),
    ...imperialShadows.card,
  },
  heroGlowTop: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: moderateScale(120),
    height: moderateScale(120),
    borderRadius: moderateScale(60),
    backgroundColor: 'rgba(254, 214, 91, 0.2)',
  },
  heroGlowBottom: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: moderateScale(120),
    height: moderateScale(120),
    borderRadius: moderateScale(60),
    backgroundColor: 'rgba(255, 175, 214, 0.15)',
  },
  heroImageWrapper: {
    width: moderateScale(140),
    height: moderateScale(100),
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: verticalScale(6),
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  perkPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
    backgroundColor: imperialColors.surfaceContainerLow,
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(20),
    marginTop: verticalScale(6),
  },
  perkText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: imperialColors.onSurface,
  },

  // Frequency Selector Tabs
  freqSection: {
    marginBottom: verticalScale(14),
  },
  freqLabel: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: imperialColors.onSurfaceVariant,
    marginBottom: verticalScale(6),
  },
  freqTabsWrapper: {
    flexDirection: 'row',
    backgroundColor: imperialColors.surfaceContainerHigh,
    borderRadius: moderateScale(22),
    padding: moderateScale(3),
  },
  freqTab: {
    flex: 1,
    paddingVertical: verticalScale(8),
    alignItems: 'center',
    borderRadius: moderateScale(18),
  },
  freqTabActive: {
    backgroundColor: imperialColors.primaryContainer,
    ...imperialShadows.card,
  },
  freqTabText: {
    fontSize: responsiveFontSize(12),
    fontWeight: '600',
    color: imperialColors.onSurfaceVariant,
  },
  freqTabTextActive: {
    fontWeight: '800',
    color: '#FFFFFF',
  },

  // Monthly Amount Card
  amountCard: {
    backgroundColor: imperialColors.surfaceContainerLowest,
    borderRadius: moderateScale(18),
    padding: moderateScale(16),
    marginBottom: verticalScale(14),
    ...imperialShadows.card,
  },
  amountHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(8),
  },
  amountLabel: {
    fontSize: responsiveFontSize(13),
    fontWeight: '700',
    color: imperialColors.onSurfaceVariant,
  },
  minBadge: {
    fontSize: responsiveFontSize(11),
    fontWeight: '800',
    color: imperialColors.secondary,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: imperialColors.surfaceContainerLow,
    borderRadius: moderateScale(14),
    paddingHorizontal: moderateScale(14),
    paddingVertical: verticalScale(10),
    marginBottom: verticalScale(10),
  },
  amountInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  currencySymbol: {
    fontSize: responsiveFontSize(26),
    fontWeight: '800',
    color: imperialColors.primaryContainer,
    marginRight: moderateScale(4),
  },
  amountTextInput: {
    fontSize: responsiveFontSize(26),
    fontWeight: '800',
    color: imperialColors.primaryContainer,
    flex: 1,
    padding: 0,
  },
  optionsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: imperialColors.surfaceContainer,
    paddingHorizontal: moderateScale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(12),
    gap: 2,
  },
  optionsText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: imperialColors.onSurface,
  },
  chipsRow: {
    flexDirection: 'row',
    gap: moderateScale(8),
  },
  chipItem: {
    flex: 1,
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(12),
    backgroundColor: imperialColors.surfaceContainer,
    alignItems: 'center',
  },
  chipItemActive: {
    backgroundColor: imperialColors.secondaryFixed,
  },
  chipText: {
    fontSize: responsiveFontSize(12),
    fontWeight: '600',
    color: imperialColors.onSurface,
  },
  chipTextActive: {
    fontWeight: '800',
    color: imperialColors.onSecondaryFixed,
  },

  // Auto-Debit Date Selector
  cycleDateCard: {
    backgroundColor: imperialColors.surfaceContainerLowest,
    borderRadius: moderateScale(18),
    padding: moderateScale(14),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(14),
    ...imperialShadows.card,
  },
  cycleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
  },
  calendarIconCircle: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: 'rgba(254, 214, 91, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cycleLabel: {
    fontSize: responsiveFontSize(10),
    fontWeight: '800',
    color: imperialColors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  cycleValue: {
    fontSize: responsiveFontSize(13),
    fontWeight: '700',
    color: imperialColors.onSurface,
    marginTop: 2,
  },
  changeBtn: {
    backgroundColor: imperialColors.surfaceContainer,
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(14),
  },
  changeBtnText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: imperialColors.primaryContainer,
  },

  // Projection Calculator Card
  projectionCard: {
    backgroundColor: imperialColors.primaryContainer,
    borderRadius: moderateScale(20),
    padding: moderateScale(16),
    marginBottom: verticalScale(18),
    position: 'relative',
    overflow: 'hidden',
    ...imperialShadows.heroBanner,
  },
  projectionGlow: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: moderateScale(110),
    height: moderateScale(110),
    borderRadius: moderateScale(55),
    backgroundColor: 'rgba(254, 214, 91, 0.22)',
  },
  projectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(12),
  },
  projectionHeaderLabel: {
    fontSize: responsiveFontSize(11),
    fontWeight: '800',
    color: imperialColors.secondaryFixed,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  projectionStatsRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  projectionStatCol: {
    flex: 1,
  },
  projectionStatLabel: {
    fontSize: responsiveFontSize(11),
    color: imperialColors.primaryFixedDim,
    marginBottom: 2,
  },
  projectionStatWeight: {
    fontSize: responsiveFontSize(20),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  projectionStatValue: {
    fontSize: responsiveFontSize(20),
    fontWeight: '800',
    color: imperialColors.secondaryFixed,
    textAlign: 'right',
  },
  projectionFootnote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: verticalScale(12),
    paddingTop: verticalScale(10),
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255, 255, 255, 0.15)',
  },
  projectionFootnoteLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
  },
  projectionFootnoteText: {
    fontSize: responsiveFontSize(11),
    color: imperialColors.surfaceContainerHighest,
  },

  // Action CTA
  startSipButton: {
    width: '100%',
    height: verticalScale(50),
    borderRadius: moderateScale(25),
    backgroundColor: imperialColors.primaryContainer,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(8),
    marginBottom: verticalScale(10),
    ...imperialShadows.buttonPrimary,
  },
  startSipButtonText: {
    fontSize: responsiveFontSize(16),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  autoDebitFootnote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
    paddingHorizontal: moderateScale(10),
  },
  autoDebitText: {
    fontSize: responsiveFontSize(11),
    color: imperialColors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 16,
  },
});
