/**
 * DigitGold - Home Feature: Quick Action Grid
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Icon } from '../../../components/Icon';
import { colors, spacing, radii, moderateScale, responsiveFontSize } from '../../../theme';
import type { ActionItemConfig, QuickActionGridProps } from '../../../types/features/home';

const styles = StyleSheet.create({
  quickActionsGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.xs,
    width: '100%',
  },
  actionItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIconContainer: {
    width: moderateScale(52),
    height: moderateScale(52),
    borderRadius: radii.xl,
    backgroundColor: colors.gold.pill,
    borderWidth: 1,
    borderColor: 'rgba(234, 179, 8, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontSize: responsiveFontSize(11),
    fontWeight: '600',
    color: colors.slate[700],
    marginTop: spacing.xs,
    textAlign: 'center',
  },
});

export const QuickActionGrid: React.FC<QuickActionGridProps> = ({
  onBuyGoldPress,
  onGoldSipPress,
  onGoalsPress,
  onFamilyPress,
}) => {
  const actions: ActionItemConfig[] = [
    { id: 'buy', label: 'Buy Gold', icon: 'plus', onPress: onBuyGoldPress },
    { id: 'sip', label: 'Gold SIP', icon: 'calendar', onPress: onGoldSipPress },
    { id: 'goals', label: 'My Goals', icon: 'shield', onPress: onGoalsPress },
    { id: 'family', label: 'Family', icon: 'family', onPress: onFamilyPress },
  ];

  return (
    <View style={styles.quickActionsGrid}>
      {actions.map((act) => (
        <TouchableOpacity
          key={act.id}
          activeOpacity={0.8}
          onPress={act.onPress}
          style={styles.actionItem}
        >
          <View style={styles.actionIconContainer}>
            <Icon name={act.icon} size={24} color={colors.gold[600]} />
          </View>
          <Text style={styles.actionLabel}>{act.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};
