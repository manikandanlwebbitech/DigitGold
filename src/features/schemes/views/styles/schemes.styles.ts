/**
 * DigitGold - Gold Savings Schemes Styles (MVVM - View Layer)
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

export const schemesStyles = StyleSheet.create({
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
  backButton: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(19),
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: responsiveFontSize(17),
    fontWeight: '800',
    color: imperialColors.primaryContainer,
  },
  infoButton: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(19),
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Live Market Ticker Sub-bar
  tickerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: imperialColors.surfaceContainerLow,
    borderRadius: moderateScale(14),
    paddingHorizontal: moderateScale(14),
    paddingVertical: verticalScale(10),
    marginTop: verticalScale(6),
    marginBottom: verticalScale(14),
    ...imperialShadows.card,
  },
  tickerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
  },
  tickerPulseDot: {
    width: moderateScale(7),
    height: moderateScale(7),
    borderRadius: moderateScale(3.5),
    backgroundColor: imperialColors.secondary,
  },
  tickerLabel: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: imperialColors.onSurfaceVariant,
  },
  tickerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
  },
  tickerRateValue: {
    fontSize: responsiveFontSize(14),
    fontWeight: '800',
    color: imperialColors.primaryContainer,
  },
  tickerRateUnit: {
    fontSize: responsiveFontSize(11),
    color: imperialColors.onSurfaceVariant,
    fontWeight: '500',
  },
  tickerChangePill: {
    backgroundColor: imperialColors.secondaryFixed,
    paddingHorizontal: moderateScale(6),
    paddingVertical: verticalScale(2),
    borderRadius: moderateScale(8),
  },
  tickerChangeText: {
    fontSize: responsiveFontSize(10),
    fontWeight: '800',
    color: imperialColors.onSecondaryFixed,
  },

  // Schemes List
  schemesListWrapper: {
    gap: verticalScale(10),
    marginBottom: verticalScale(16),
  },
  schemeCard: {
    backgroundColor: imperialColors.surfaceContainerLowest,
    borderRadius: moderateScale(18),
    borderWidth: 1,
    borderColor: imperialColors.surfaceContainerLow,
    padding: moderateScale(14),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...imperialShadows.card,
  },
  schemeCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(12),
    flex: 1,
    minWidth: 0,
  },
  thumbnailContainer: {
    width: moderateScale(56),
    height: moderateScale(60),
    borderRadius: moderateScale(14),
    backgroundColor: 'rgba(254, 214, 91, 0.22)',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbnailImg: {
    width: '100%',
    height: '100%',
  },
  schemeInfoCol: {
    flex: 1,
    minWidth: 0,
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
    marginBottom: verticalScale(3),
  },
  primaryBadge: {
    paddingHorizontal: moderateScale(7),
    paddingVertical: verticalScale(2),
    borderRadius: moderateScale(10),
  },
  badgePopular: {
    backgroundColor: imperialColors.secondaryFixed,
  },
  badgeOneTime: {
    backgroundColor: imperialColors.surfaceContainer,
  },
  badgeExchange: {
    backgroundColor: imperialColors.surfaceContainer,
  },
  badgeVip: {
    backgroundColor: imperialColors.primaryContainer,
  },
  primaryBadgeText: {
    fontSize: responsiveFontSize(10),
    fontWeight: '800',
  },
  badgePopularText: {
    color: imperialColors.onSecondaryFixed,
  },
  badgeVipText: {
    color: imperialColors.primaryFixed,
  },
  badgeDefaultText: {
    color: imperialColors.onSurfaceVariant,
  },
  secondaryBadge: {
    paddingHorizontal: moderateScale(6),
    paddingVertical: verticalScale(2),
    borderRadius: moderateScale(8),

  },
  secondaryBadgeText: {
    fontSize: responsiveFontSize(10),
    fontWeight: '600',
    color: imperialColors.secondary,
  },
  schemeTitle: {
    fontSize: responsiveFontSize(14),
    fontWeight: '800',
    color: imperialColors.onSurface,
  },
  schemeMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
    marginTop: verticalScale(2),
  },
  tenureBold: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: imperialColors.secondary,
  },
  metaDot: {
    color: imperialColors.onSurfaceVariant,
    fontSize: 10,
  },
  minInvestmentText: {
    fontSize: responsiveFontSize(11),
    color: imperialColors.onSurfaceVariant,
  },
  chevronCircle: {
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: moderateScale(16),
    backgroundColor: imperialColors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: moderateScale(8),
  },

  // Trust Value Proposition Card
  trustCard: {
    backgroundColor: imperialColors.primaryContainer,
    borderRadius: moderateScale(20),
    padding: moderateScale(16),
    position: 'relative',
    overflow: 'hidden',
    marginBottom: verticalScale(16),
    ...imperialShadows.heroBanner,
  },
  trustGlow: {
    position: 'absolute',
    top: -25,
    right: -25,
    width: moderateScale(110),
    height: moderateScale(110),
    borderRadius: moderateScale(55),
    backgroundColor: 'rgba(254, 214, 91, 0.16)',
  },
  trustCardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: moderateScale(12),
  },
  trustIconCircle: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: 'rgba(255, 224, 136, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trustTitle: {
    fontSize: responsiveFontSize(15),
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: verticalScale(4),
  },
  trustDescription: {
    fontSize: responsiveFontSize(12),
    color: imperialColors.primaryFixedDim,
    lineHeight: 18,
  },
  trustPointsGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(14),
    marginTop: verticalScale(10),
  },
  trustPointItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
  },
  trustPointText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: '#FFFFFF',
  },

  // Plan Calculator Card
  calcCard: {
    backgroundColor: imperialColors.surfaceContainerLow,
    borderRadius: moderateScale(18),
    padding: moderateScale(14),
    marginBottom: verticalScale(16),
    ...imperialShadows.card,
  },
  calcHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(10),
  },
  calcTitle: {
    fontSize: responsiveFontSize(14),
    fontWeight: '800',
    color: imperialColors.primaryContainer,
  },
  compareLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  compareText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: imperialColors.secondary,
  },
  calcInnerCard: {
    backgroundColor: imperialColors.surfaceContainerLowest,
    borderRadius: moderateScale(14),
    padding: moderateScale(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  calcSubLabel: {
    fontSize: responsiveFontSize(10),
    fontWeight: '800',
    color: imperialColors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  calcValuePrimary: {
    fontSize: responsiveFontSize(16),
    fontWeight: '800',
    color: imperialColors.onSurface,
    marginTop: 2,
  },
  calcValueSub: {
    fontSize: responsiveFontSize(11),
    fontWeight: '500',
    color: imperialColors.onSurfaceVariant,
  },
  calcBonusHighlight: {
    fontSize: responsiveFontSize(14),
    fontWeight: '800',
    color: imperialColors.secondary,
    marginTop: 2,
  },

  // Start CTA Button
  startCtaButton: {
    width: '100%',
    height: verticalScale(50),
    borderRadius: moderateScale(25),
    backgroundColor: imperialColors.primaryContainer,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(8),
    ...imperialShadows.buttonPrimary,
  },
  startCtaText: {
    fontSize: responsiveFontSize(15),
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
