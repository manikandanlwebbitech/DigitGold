/**
 * DigitGold - Design System Spacing & Responsive Dimensions
 */

import { moderateScale, scale, verticalScale } from '../utils/responsive';

export const spacing = {
  none: 0,
  xxs: moderateScale(2),
  xs: moderateScale(4),
  sm: moderateScale(8),
  md: moderateScale(12),
  lg: moderateScale(16),
  xl: moderateScale(20),
  xxl: moderateScale(24),
  xxxl: moderateScale(32),
  huge: moderateScale(40),
  giant: moderateScale(48),
  massive: moderateScale(64),
} as const;

export const layout = {
  screenPaddingHorizontal: moderateScale(20),
  screenPaddingVertical: moderateScale(16),
  cardPadding: moderateScale(16),
  headerHeight: verticalScale(56),
  bottomBarHeight: verticalScale(68),
  buttonHeight: Math.max(48, verticalScale(48)),
  buttonHeightSm: Math.max(36, verticalScale(36)),
  inputHeight: Math.max(52, verticalScale(52)),
  avatarSizeSm: moderateScale(36),
  avatarSizeMd: moderateScale(48),
  avatarSizeLg: moderateScale(80),
  avatarSizeXl: moderateScale(96),
  iconSizeSm: moderateScale(16),
  iconSizeMd: moderateScale(20),
  iconSizeLg: moderateScale(24),
  iconSizeXl: moderateScale(32),
  progressBarHeight: moderateScale(8),
  progressBarHeightSm: moderateScale(6),
  progressBarHeightLg: moderateScale(10),
} as const;

export type SpacingType = typeof spacing;
export type LayoutType = typeof layout;

export default spacing;
