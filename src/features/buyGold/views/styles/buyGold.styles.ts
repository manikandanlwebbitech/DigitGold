/**
 * DigitGold - Buy Gold Feature Styles (MVVM - View Layer)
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

export const buyGoldStyles = StyleSheet.create({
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
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: responsiveFontSize(17),
    fontWeight: '800',
    color: imperialColors.primaryContainer,
  },
  headerSubtitle: {
    fontSize: responsiveFontSize(10),
    fontWeight: '600',
    color: imperialColors.onSurfaceVariant,
    marginTop: 1,
  },
  purityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: imperialColors.surfaceContainerHigh,
    paddingHorizontal: moderateScale(8),
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(12),
    gap: moderateScale(4),
  },
  purityText: {
    fontSize: responsiveFontSize(10),
    fontWeight: '700',
    color: imperialColors.onSurfaceVariant,
  },

  // Live Rate Pulse Banner
  rateBanner: {
    backgroundColor: imperialColors.surfaceContainerLow,
    borderRadius: moderateScale(16),
    paddingHorizontal: moderateScale(14),
    paddingVertical: verticalScale(10),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(14),
    ...imperialShadows.card,
  },
  rateBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
  },
  pulsingDotWrapper: {
    width: moderateScale(10),
    height: moderateScale(10),
    borderRadius: moderateScale(5),
    backgroundColor: imperialColors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulsingDotCore: {
    width: moderateScale(6),
    height: moderateScale(6),
    borderRadius: moderateScale(3),
    backgroundColor: imperialColors.secondary,
  },
  rateLabel: {
    fontSize: responsiveFontSize(10),
    fontWeight: '800',
    color: imperialColors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  rateValuesRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: moderateScale(4),
    marginTop: 1,
  },
  rateValueText: {
    fontSize: responsiveFontSize(14),
    fontWeight: '800',
    color: imperialColors.primaryContainer,
  },
  ratePerGram: {
    fontSize: responsiveFontSize(11),
    fontWeight: '500',
    color: imperialColors.onSurfaceVariant,
  },
  rateChange: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: imperialColors.secondary,
    marginLeft: moderateScale(4),
  },
  timerBadge: {
    backgroundColor: imperialColors.surfaceContainer,
    paddingHorizontal: moderateScale(8),
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(10),
  },
  timerText: {
    fontSize: responsiveFontSize(10),
    fontWeight: '700',
    color: imperialColors.onSurfaceVariant,
  },

  // Mode Toggle Tabs
  modeTabsWrapper: {
    flexDirection: 'row',
    backgroundColor: imperialColors.surfaceContainer,
    borderRadius: moderateScale(25),
    padding: moderateScale(4),
    marginBottom: verticalScale(16),
  },
  modeTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(22),
    gap: moderateScale(6),
  },
  modeTabActive: {
    backgroundColor: imperialColors.primaryContainer,
    ...imperialShadows.card,
  },
  modeTabText: {
    fontSize: responsiveFontSize(12),
    fontWeight: '600',
    color: imperialColors.onSurfaceVariant,
  },
  modeTabTextActive: {
    fontWeight: '800',
    color: '#FFFFFF',
  },

  // Popular Presets Section
  presetsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(8),
  },
  presetsTitle: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: imperialColors.onSurfaceVariant,
  },
  zeroFeeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(3),
  },
  zeroFeeText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: imperialColors.secondary,
  },
  presetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: moderateScale(10),
    marginBottom: verticalScale(16),
  },
  presetCard: {
    width: '48%',
    backgroundColor: imperialColors.surfaceContainerLowest,
    borderRadius: moderateScale(16),
    padding: moderateScale(14),
    height: verticalScale(90),
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderColor: 'transparent',
    ...imperialShadows.card,
  },
  presetCardSelected: {
    backgroundColor: '#FFFBEB',
    borderColor: imperialColors.goldBullion,
    ...imperialShadows.cardHover,
  },
  presetCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  presetAmountText: {
    fontSize: responsiveFontSize(16),
    fontWeight: '800',
    color: imperialColors.onSurface,
  },
  presetAmountSelected: {
    color: imperialColors.primaryContainer,
  },
  presetIconCircle: {
    width: moderateScale(24),
    height: moderateScale(24),
    borderRadius: moderateScale(12),
    backgroundColor: imperialColors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  presetIconCircleSelected: {
    backgroundColor: imperialColors.secondary,
  },
  presetBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  presetGramsBadge: {
    backgroundColor: imperialColors.surfaceContainerLow,
    paddingHorizontal: moderateScale(8),
    paddingVertical: verticalScale(2),
    borderRadius: moderateScale(10),
  },
  presetGramsBadgeSelected: {
    backgroundColor: imperialColors.secondaryFixed,
  },
  presetGramsText: {
    fontSize: responsiveFontSize(10),
    fontWeight: '600',
    color: imperialColors.onSurfaceVariant,
  },
  presetGramsTextSelected: {
    fontWeight: '800',
    color: imperialColors.onSecondaryFixed,
  },
  popularPillText: {
    fontSize: responsiveFontSize(10),
    fontWeight: '800',
    color: imperialColors.secondary,
  },

  // Amount Input Module
  amountCard: {
    backgroundColor: imperialColors.surfaceContainerLowest,
    borderRadius: moderateScale(18),
    padding: moderateScale(16),
    marginBottom: verticalScale(16),
    ...imperialShadows.card,
  },
  amountHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(10),
  },
  amountLabel: {
    fontSize: responsiveFontSize(13),
    fontWeight: '700',
    color: imperialColors.onSurfaceVariant,
  },
  switchModeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
  },
  switchModeText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: imperialColors.secondary,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: imperialColors.surfaceContainerLow,
    borderRadius: moderateScale(14),
    paddingHorizontal: moderateScale(14),
    paddingVertical: verticalScale(10),
  },
  currencyPrefix: {
    fontSize: responsiveFontSize(26),
    fontWeight: '800',
    color: imperialColors.primaryContainer,
    marginRight: moderateScale(6),
  },
  textInputField: {
    flex: 1,
    fontSize: responsiveFontSize(26),
    fontWeight: '800',
    color: imperialColors.onSurface,
    padding: 0,
  },
  clearButton: {
    padding: moderateScale(4),
  },
  conversionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
    marginTop: verticalScale(10),
  },
  conversionText: {
    fontSize: responsiveFontSize(12),
    color: imperialColors.onSurfaceVariant,
  },
  conversionHighlight: {
    fontWeight: '800',
    color: imperialColors.primaryContainer,
  },

  // Augmont Secured Vault Card
  vaultCard: {
    backgroundColor: imperialColors.primaryContainer,
    borderRadius: moderateScale(16),
    padding: moderateScale(14),
    marginBottom: verticalScale(16),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...imperialShadows.card,
  },
  vaultLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
  },
  vaultIconBox: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(19),
    backgroundColor: 'rgba(255, 224, 136, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  vaultTitle: {
    fontSize: responsiveFontSize(10),
    fontWeight: '800',
    color: imperialColors.onPrimaryContainer,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  vaultSub: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 1,
  },
  freeStorageBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    paddingHorizontal: moderateScale(8),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(12),
  },
  freeStorageText: {
    fontSize: responsiveFontSize(10),
    fontWeight: '800',
    color: imperialColors.secondaryFixed,
  },

  // Action Button & Trust Badges
  proceedButton: {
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
  proceedButtonText: {
    fontSize: responsiveFontSize(15),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  proceedAmountBadge: {
    fontSize: responsiveFontSize(15),
    fontWeight: '800',
    color: imperialColors.secondaryFixed,
  },
  trustRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
    marginBottom: verticalScale(14),
  },
  trustText: {
    fontSize: responsiveFontSize(10),
    fontWeight: '600',
    color: imperialColors.onSurfaceVariant,
    textAlign: 'center',
  },

  // Physical Coins Info Pill
  coinsInfoPill: {
    backgroundColor: imperialColors.surfaceContainer,
    borderRadius: moderateScale(16),
    padding: moderateScale(12),
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
  },
  coinIconCircle: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: imperialColors.secondaryFixed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinInfoTitle: {
    fontSize: responsiveFontSize(12),
    fontWeight: '800',
    color: imperialColors.primaryContainer,
  },
  coinInfoSub: {
    fontSize: responsiveFontSize(11),
    color: imperialColors.onSurfaceVariant,
    marginTop: 2,
  },
});
