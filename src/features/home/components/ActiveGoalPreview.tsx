/**
 * DigitGold - Home Feature: Active Goal Preview Card
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { cardStyles } from '../../../components/Card';
import { Icon } from '../../../components/Icon';
import { ProgressBar } from '../../../components/ProgressBar';
import { colors, spacing, radii, moderateScale, responsiveFontSize } from '../../../theme';
import type { ActiveGoalPreviewProps } from '../../../types/features/home';

const styles = StyleSheet.create({
  goalCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  goalIconContainer: {
    width: moderateScale(48),
    height: moderateScale(48),
    borderRadius: radii.xl,
    backgroundColor: colors.gold.pill,
    borderWidth: 1,
    borderColor: 'rgba(234, 179, 8, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalInfoCol: {
    flex: 1,
  },
  goalTitle: {
    fontSize: responsiveFontSize(14),
    fontWeight: '700',
    color: colors.slate[900],
  },
});

export const ActiveGoalPreview: React.FC<ActiveGoalPreviewProps> = ({
  title = 'Wedding Plan',
  currentGrams = 3.2,
  targetGrams = 5,
  percentage = 64,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      style={[cardStyles.base, styles.goalCardRow]}
    >
      {/* Golden Ring Icon Container */}
      <View style={styles.goalIconContainer}>
        <Icon name="ring" size={26} color={colors.gold[500]} />
      </View>

      {/* Goal Details & Progress Indicator */}
      <View style={styles.goalInfoCol}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 2 }}>
          <Text style={styles.goalTitle}>{title}</Text>
          <Text style={{ fontSize: 12, fontWeight: '700', color: colors.slate[700] }}>
            {percentage}%
          </Text>
        </View>

        <Text style={{ fontSize: 12, color: colors.slate[500], fontWeight: '500', marginBottom: 6 }}>
          <Text style={{ fontWeight: '700', color: colors.slate[900] }}>{currentGrams}</Text> / {targetGrams} g
        </Text>

        <ProgressBar progress={percentage} showPercentage={false} height={6} />
      </View>
    </TouchableOpacity>
  );
};
