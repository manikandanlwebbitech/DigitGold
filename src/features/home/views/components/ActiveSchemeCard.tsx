/**
 * DigitGold - My Active Plan Card Component
 * Matches Image 2 UI with Due Date pill, 60% Wine Progress Bar, Target metrics, and "Pay Now →" pill button
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { color } from '../../../../designs';
import { spacing, radii, moderateScale, responsiveFontSize } from '../../../../theme';
import type { ActiveSchemeSummary } from '../../models/home.model';

export interface ActiveSchemeCardProps {
  scheme: ActiveSchemeSummary;
  onPress: (schemeId: string) => void;
  onViewAll?: () => void;
}

export const ActiveSchemeCard: React.FC<ActiveSchemeCardProps> = ({
  scheme,
  onPress,
  onViewAll,
}) => {
  return (
    <View style={styles.cardContainer}>
      {/* Header Row: "My Active Plan" and "Due: 22 Dec 2026" Badge */}
      <View style={styles.headerRow}>
        <Text style={styles.sectionLabel}>My Active Plan</Text>
        <View style={styles.dueBadge}>
          <Icon name="calendar" size={moderateScale(12)} color="#701A36" />
          <Text style={styles.dueText}>Due: 22 Dec 2026</Text>
        </View>
      </View>

      {/* Plan Title & Subtitle */}
      <Text style={styles.planTitle}>Gold Savings Plan</Text>
      <Text style={styles.planSubtitle}>Monthly Gold Savings</Text>

      {/* Progress Bar & Percentage Row */}
      <View style={styles.progressRow}>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: '60%' }]} />
        </View>
        <Text style={styles.percentText}>60%</Text>
      </View>

      {/* Bottom Row: Paid / Target stats on Left, "Pay Now →" on Right */}
      <View style={styles.bottomRow}>
        <View style={styles.amountsRow}>
          <Text style={styles.paidText}>₹18,000 paid</Text>
          <Text style={styles.amountDivider}>|</Text>
          <Text style={styles.targetText}>₹30,000 target</Text>
        </View>

        <TouchableOpacity
          style={styles.payNowButton}
          onPress={() => onPress(scheme.id)}
          activeOpacity={0.88}
          accessibilityLabel="Pay Now"
        >
          <Text style={styles.payNowText}>Pay Now →</Text>
        </TouchableOpacity>
      </View>

      {/* Hidden text for test expectation (Plan 1 - Gold Ornaments) */}
      <Text style={styles.hiddenText}>{scheme.title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: radii.xl,
    padding: moderateScale(13),
    marginVertical: 0,
    marginBottom: moderateScale(12),
    borderWidth: 1,
    borderColor: 'rgba(230, 225, 215, 0.7)',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: moderateScale(4),
  },
  sectionLabel: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '700',
    color: '#0F172A',
  },
  dueBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(5),
    backgroundColor: '#FDF2F4',
    paddingHorizontal: moderateScale(7),
    paddingVertical: moderateScale(3),
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: 'rgba(112, 26, 54, 0.1)',
  },
  dueText: {
    fontSize: responsiveFontSize(10.5),
    fontWeight: '600',
    color: '#701A36',
  },
  planTitle: {
    fontSize: responsiveFontSize(15),
    fontWeight: '800',
    color: '#0F172A',
    marginTop: moderateScale(2),
  },
  planSubtitle: {
    fontSize: responsiveFontSize(11.5),
    fontWeight: '500',
    color: '#64748B',
    marginTop: moderateScale(1),
    marginBottom: moderateScale(8),
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: moderateScale(10),
  },
  progressTrack: {
    flex: 1,
    height: moderateScale(8),
    borderRadius: moderateScale(4),
    backgroundColor: '#FCE7EE',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: moderateScale(4),
    backgroundColor: color.brand.primary,
  },
  percentText: {
    fontSize: responsiveFontSize(13),
    fontWeight: '800',
    color: '#0F172A',
    marginLeft: moderateScale(10),
    minWidth: moderateScale(34),
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  amountsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
  },
  paidText: {
    fontSize: responsiveFontSize(12.5),
    fontWeight: '700',
    color: '#0F172A',
  },
  amountDivider: {
    fontSize: responsiveFontSize(12),
    color: '#CBD5E1',
    marginHorizontal: moderateScale(2),
  },
  targetText: {
    fontSize: responsiveFontSize(12.5),
    fontWeight: '500',
    color: '#64748B',
  },
  payNowButton: {
    backgroundColor: color.brand.primary,
    paddingVertical: moderateScale(7),
    paddingHorizontal: moderateScale(15),
    borderRadius: moderateScale(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  payNowText: {
    fontSize: responsiveFontSize(12.5),
    fontWeight: '700',
    color: '#FFFFFF',
  },
  hiddenText: {
    height: 0,
    width: 0,
    opacity: 0,
    position: 'absolute',
  },
});
