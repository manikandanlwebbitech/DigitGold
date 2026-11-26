/**
 * DigitGold - Payment Summary Card Component
 * Displays the transparent gold value, GST (3%), and total payable breakdown
 * Exactly matching the reference UI
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { moderateScale, responsiveFontSize } from '../../../../utils/responsive';

export interface PaymentSummaryCardProps {
  goldValue: number;
  gst: number;
  totalPayable: number;
}

export const PaymentSummaryCard: React.FC<PaymentSummaryCardProps> = ({
  goldValue,
  gst,
  totalPayable,
}) => {
  const formattedGoldValue = `₹${goldValue.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

  const formattedGst = `₹${gst.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

  const formattedTotal = `₹${totalPayable.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

  return (
    <View style={styles.cardContainer}>
      <Text style={styles.summaryTitle}>Payment Summary</Text>

      {/* Row 1: Gold Value */}
      <View style={styles.summaryRow}>
        <Text style={styles.rowLabel}>Gold Value (99.9% Purity)</Text>
        <Text style={styles.rowValue}>{formattedGoldValue}</Text>
      </View>

      {/* Row 2: GST */}
      <View style={styles.summaryRow}>
        <Text style={styles.rowLabel}>GST (3%)</Text>
        <Text style={styles.rowValue}>{formattedGst}</Text>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Row 3: Total Payable */}
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total Payable</Text>
        <Text style={styles.totalValue}>{formattedTotal}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(20),
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(18),
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#54122C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: moderateScale(18),
  },
  summaryTitle: {
    fontSize: responsiveFontSize(16),
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: moderateScale(14),
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: moderateScale(5),
  },
  rowLabel: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '500',
    color: '#64748B',
  },
  rowValue: {
    fontSize: responsiveFontSize(14),
    fontWeight: '700',
    color: '#0F172A',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: moderateScale(12),
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalLabel: {
    fontSize: responsiveFontSize(15),
    fontWeight: '800',
    color: '#0F172A',
  },
  totalValue: {
    fontSize: responsiveFontSize(17.5),
    fontWeight: '900',
    color: '#0F172A',
  },
});

export default PaymentSummaryCard;
