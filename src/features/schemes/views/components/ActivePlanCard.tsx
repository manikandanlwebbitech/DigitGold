/**
 * DigitGold - Active Savings Plan Card Component
 * Displays user's enrolled active gold savings plan with progress and pay CTA
 */

import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { color } from '../../../../designs/palettes';
import { moderateScale, responsiveFontSize } from '../../../../utils/responsive';
import type { ActivePlan } from '../../models/schemes.model';

export interface ActivePlanCardProps {
  plan: ActivePlan;
  onPayNext?: (plan: ActivePlan) => void;
  onPress?: (plan: ActivePlan) => void;
}

export const ActivePlanCard: React.FC<ActivePlanCardProps> = ({
  plan,
  onPayNext,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress && onPress(plan)}
      activeOpacity={0.88}
    >
      {/* Header: Title & Status */}
      <View style={styles.headerRow}>
        <View style={styles.titleCol}>
          <Text style={styles.planTitle}>{plan.title}</Text>
          <Text style={styles.dueDateText}>Next Due: {plan.nextDueDate}</Text>
        </View>

        <View style={styles.statusPill}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>{plan.status}</Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressBar,
              { width: `${plan.progressPercent}%` },
            ]}
          />
        </View>
        <Text style={styles.progressPercentText}>{plan.progressPercent}%</Text>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Paid So Far</Text>
          <Text style={styles.statValue}>{plan.paidValue}</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Target Value</Text>
          <Text style={styles.statValue}>{plan.totalValue}</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Monthly Installment</Text>
          <Text style={styles.statValueHighlight}>{plan.monthlySavings}</Text>
        </View>
      </View>

      {/* Action Button */}
      <TouchableOpacity
        style={styles.payButton}
        onPress={() => onPayNext && onPayNext(plan)}
        activeOpacity={0.8}
      >
        <Text style={styles.payButtonText}>
          Pay Next Installment ({plan.monthlySavings})
        </Text>
        <Icon name="arrowRight" size={moderateScale(16)} color="#FFFFFF" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(18),
    padding: moderateScale(16),
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#54122C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: moderateScale(14),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: moderateScale(12),
  },
  titleCol: {
    flex: 1,
  },
  planTitle: {
    fontSize: responsiveFontSize(16),
    fontWeight: '800',
    color: '#0F172A',
  },
  dueDateText: {
    fontSize: responsiveFontSize(12),
    color: '#64748B',
    marginTop: moderateScale(3),
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(5),
    backgroundColor: '#ECFDF5',
    paddingHorizontal: moderateScale(9),
    paddingVertical: moderateScale(4),
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  statusDot: {
    width: moderateScale(6),
    height: moderateScale(6),
    borderRadius: moderateScale(3),
    backgroundColor: '#10B981',
  },
  statusText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: '#047857',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
    marginBottom: moderateScale(14),
  },
  progressTrack: {
    flex: 1,
    height: moderateScale(8),
    borderRadius: moderateScale(4),
    backgroundColor: '#F1F5F9',
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: color.brand.primary,
    borderRadius: moderateScale(4),
  },
  progressPercentText: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: color.brand.primary,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderRadius: moderateScale(12),
    paddingVertical: moderateScale(10),
    paddingHorizontal: moderateScale(12),
    marginBottom: moderateScale(14),
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: moderateScale(22),
    backgroundColor: '#E2E8F0',
  },
  statLabel: {
    fontSize: responsiveFontSize(10.5),
    color: '#64748B',
    marginBottom: moderateScale(2),
  },
  statValue: {
    fontSize: responsiveFontSize(13),
    fontWeight: '700',
    color: '#0F172A',
  },
  statValueHighlight: {
    fontSize: responsiveFontSize(13),
    fontWeight: '800',
    color: '#54122C',
  },
  payButton: {
    backgroundColor: color.brand.primary,
    height: moderateScale(44),
    borderRadius: moderateScale(22),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(8),
  },
  payButtonText: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

export default ActivePlanCard;
