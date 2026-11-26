/**
 * DigitGold - Goals Feature: Goal Item Card Component
 */

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { goalsStyles } from '../styles/goals.styles';
import { Icon, IconName } from '../../../components/Icon';
import { ProgressBar } from '../../../components/ProgressBar';
import { colors } from '../../../designs/colors';
import type { GoalData, GoalCardProps } from '../../../types/features/goals';

export type { GoalData, GoalCardProps };





export const GoalCard: React.FC<GoalCardProps> = ({ goal, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      style={goalsStyles.goalItemCard}
    >
      {/* Icon */}
      <View style={goalsStyles.goalIconContainer}>
        <Icon name={goal.icon} size={24} color={colors.gold[600]} />
      </View>

      {/* Goal Details */}
      <View style={goalsStyles.goalInfoColumn}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <Text style={goalsStyles.goalTitle}>{goal.title}</Text>
          <Text style={{ fontSize: 11, fontWeight: '700', color: colors.slate[600] }}>
            {goal.progressPercent}%
          </Text>
        </View>

        <Text style={goalsStyles.goalValues}>
          {goal.currentValue}{' '}
          <Text style={{ fontWeight: '400', color: colors.slate[400] }}>
            / {goal.targetValue}
          </Text>
        </Text>

        <ProgressBar
          progress={goal.progressPercent}
          showPercentage={false}
          height={6}
          style={{ marginVertical: 6 }}
        />

        <View style={goalsStyles.goalTargetDateRow}>
          <Icon name="calendar" size={12} color={colors.slate[400]} />
          <Text style={goalsStyles.goalTargetDateText}>{goal.targetDate}</Text>
        </View>
      </View>

      {/* Chevron Right */}
      <Icon name="chevronRight" size={18} color={colors.slate[400]} />
    </TouchableOpacity>
  );
};
