/**
 * DigitGold - Global Badge & Chip Components
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { spacing } from '../designs/spacing';
import { radii } from '../designs/radii';
import { moderateScale, responsiveFontSize } from '../utils/responsive';
import { Icon } from './Icon';
import type { TrendBadgeProps, LivePillProps, VerifiedBadgeProps, QuickChipProps } from '../types/components';

export const badgeStyles = StyleSheet.create({
  // Trend / Positive Return Pill (+2.5%, +1.8%)
  positivePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: spacing.sm,
    paddingVertical: moderateScale(3),
    borderRadius: radii.full,
    alignSelf: 'flex-start',
  },
  positivePillText: {
    color: colors.status.success,
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    marginLeft: 2,
  },

  // Live Rate Pill (Live: ₹10,112/g)
  livePill: {
    backgroundColor: colors.gold[50],
    borderWidth: 1,
    borderColor: colors.gold[200],
    paddingHorizontal: spacing.sm,
    paddingVertical: moderateScale(3),
    borderRadius: radii.full,
  },
  livePillText: {
    color: colors.gold[700],
    fontSize: responsiveFontSize(11),
    fontWeight: '600',
  },

  // KYC Verified Badge
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.status.successBg,
    borderWidth: 1,
    borderColor: colors.status.successBorder,
    paddingHorizontal: spacing.md,
    paddingVertical: moderateScale(4),
    borderRadius: radii.full,
    gap: 4,
  },
  verifiedBadgeText: {
    color: colors.status.success,
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
  },

  // Quick Amount Chips (₹500, ₹1,000, 0.1g, etc.)
  chipContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
    width: '100%',
  },
  chipInactive: {
    flex: 1,
    paddingVertical: moderateScale(8),
    paddingHorizontal: spacing.xs,
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: colors.slate[200],
    backgroundColor: colors.surface.chipInactive,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: moderateScale(36),
  },
  chipInactiveText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '600',
    color: colors.slate[700],
    textAlign: 'center',
  },
  chipActive: {
    flex: 1,
    paddingVertical: moderateScale(8),
    paddingHorizontal: spacing.xs,
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: colors.gold[500],
    backgroundColor: colors.gold[200],
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: moderateScale(36),
  },
  chipActiveText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: colors.gold[900],
    textAlign: 'center',
  },
});

// 1. Positive Trend Badge (+2.5%)


export const TrendBadge: React.FC<TrendBadgeProps> = ({
  value,
  isPositive = true,
  style,
}) => {
  return (
    <View style={[badgeStyles.positivePill, style]}>
      {isPositive && <Icon name="trendingUp" size={10} color={colors.status.success} />}
      <Text style={badgeStyles.positivePillText}>{value}</Text>
    </View>
  );
};

// 2. Live Gold Price Pill


export const LiveRatePill: React.FC<LivePillProps> = ({ rateText, style }) => {
  return (
    <View style={[badgeStyles.livePill, style]}>
      <Text style={badgeStyles.livePillText}>{rateText}</Text>
    </View>
  );
};

// 3. KYC Verified Badge


export const VerifiedBadge: React.FC<VerifiedBadgeProps> = ({
  label = 'Verified',
  style,
}) => {
  return (
    <View style={[badgeStyles.verifiedBadge, style]}>
      <Icon name="check" size={12} color={colors.status.success} />
      <Text style={badgeStyles.verifiedBadgeText}>{label}</Text>
    </View>
  );
};

// 4. Quick Amount Chip Button


export const QuickChip: React.FC<QuickChipProps> = ({
  label,
  active = false,
  onPress,
  style,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[active ? badgeStyles.chipActive : badgeStyles.chipInactive, style]}
    >
      <Text style={active ? badgeStyles.chipActiveText : badgeStyles.chipInactiveText}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};
