/**
 * DigitGold - Global Card Component
 */

import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { spacing } from '../designs/spacing';
import { radii } from '../designs/radii';
import type { CardVariant, CardProps } from '../types/components';

export type { CardVariant, CardProps };

export const cardStyles = StyleSheet.create({
  // Default White Card
  base: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.card,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.slate[100],
  },

  // Interactive Card
  interactive: {
  },

  // Deep Navy Gold Card (Home Dashboard Balance Card & SIP Hero)
  navyGoldCard: {
    backgroundColor: colors.navy[900],
    borderRadius: radii.card,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(234, 179, 8, 0.35)',
    overflow: 'hidden',
    position: 'relative',
  },

  // Gold Tinted Card (Family Group total card)
  goldTintedCard: {
    backgroundColor: colors.gold.tintedBg,
    borderRadius: radii.card,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.gold.tintedBorder,
  },

  // Amber / Soft Pill Card
  amberSoftCard: {
    backgroundColor: colors.gold.pill,
    borderRadius: radii.card,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.gold[300],
  },

  // Compact Stat Card
  statCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.slate[100],
    flexDirection: 'row',
    alignItems: 'center',
  },
});





export const Card: React.FC<CardProps> = ({
  children,
  variant = 'base',
  onPress,
  style,
}) => {
  const getVariantStyle = () => {
    switch (variant) {
      case 'navyGold':
        return cardStyles.navyGoldCard;
      case 'goldTinted':
        return cardStyles.goldTintedCard;
      case 'amberSoft':
        return cardStyles.amberSoftCard;
      case 'base':
      default:
        return cardStyles.base;
    }
  };

  if (onPress) {
    return (
      <TouchableOpacity
        activeOpacity={0.88}
        onPress={onPress}
        style={[getVariantStyle(), cardStyles.interactive, style]}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={[getVariantStyle(), style]}>
      {children}
    </View>
  );
};
