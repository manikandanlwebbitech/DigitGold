/**
 * DigitGold - Invoice & Breakdown Card Component
 * Displays order reference, verified 24K 999 badge, itemized breakdown,
 * dynamic plan/SIP duration and auto-pay details, total payable, and Brinks India vault assurance.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale, responsiveFontSize } from '../../../../utils/responsive';

export interface InvoiceBreakdownCardProps {
  orderRef?: string;
  purityText?: string;
  allocatedWeight: string;
  goldMarketValue: number;
  gst: number;
  totalPayable: number;
  planName?: string;
  planType?: 'instant' | 'scheme' | 'sip';
  duration?: string;
  frequency?: string;
  installmentsText?: string;
  totalTargetValue?: string;
}

export const InvoiceBreakdownCard: React.FC<InvoiceBreakdownCardProps> = ({
  orderRef = '#GLD-92841',
  purityText = '24K (99.9% Pure Gold)',
  allocatedWeight,
  goldMarketValue,
  gst,
  totalPayable,
  planName,
  planType,
  duration,
  frequency,
  installmentsText,
  totalTargetValue,
}) => {
  const formattedWeight = allocatedWeight.includes('gram')
    ? allocatedWeight
    : `${allocatedWeight} grams`;

  const formattedGoldValue = `₹${goldMarketValue.toLocaleString('en-IN', {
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

  const isSubscriptionPlan = planType === 'scheme' || planType === 'sip';

  return (
    <View style={styles.cardContainer}>
      {/* 1. Header with Order Ref & Verified 24K Badge */}
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <Text style={styles.cardTitle}>Invoice & Breakdown</Text>
          <Text style={styles.orderRefText}>Order Ref: {orderRef}</Text>
        </View>

        <View style={styles.verifiedBadge}>
          <Text style={styles.verifiedText}>Verified 24K 999</Text>
        </View>
      </View>

      {/* 2. Itemized Breakdown Rows */}
      <View style={styles.breakdownList}>
        {/* Dynamic Plan Title (if scheme/SIP) */}
        {planName && (
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Plan Name</Text>
            <Text style={styles.rowValueHighlight}>{planName}</Text>
          </View>
        )}

        {/* Dynamic Duration (if scheme/SIP) */}
        {duration && (
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Plan Duration</Text>
            <Text style={styles.rowValue}>{duration}</Text>
          </View>
        )}

        {/* Dynamic Auto-Pay / Frequency (if scheme/SIP) */}
        {frequency && (
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Auto-Pay Schedule</Text>
            <Text style={styles.autoPayValue}>{frequency}</Text>
          </View>
        )}

        {/* Dynamic Installments Count */}
        {installmentsText && (
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Installment Stage</Text>
            <Text style={styles.rowValue}>{installmentsText}</Text>
          </View>
        )}

        {/* Total Target Value (if applicable) */}
        {totalTargetValue && (
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Total Plan Value</Text>
            <Text style={styles.rowValue}>{totalTargetValue}</Text>
          </View>
        )}

        <View style={styles.row}>
          <Text style={styles.rowLabel}>Gold Purity & Type</Text>
          <Text style={styles.rowValue}>{purityText}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.rowLabel}>Allocated Weight</Text>
          <Text style={styles.rowValue}>{formattedWeight}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.rowLabel}>Gold Market Value</Text>
          <Text style={styles.rowValue}>{formattedGoldValue}</Text>
        </View>

        <View style={styles.row}>
          <View style={styles.gstLabelRow}>
            <Text style={styles.rowLabel}>Applicable GST (3%)</Text>
            <View style={styles.infoIconWrapper}>
              <Icon name="info" size={moderateScale(12)} color="#94A3B8" />
            </View>
          </View>
          <Text style={styles.rowValue}>{formattedGst}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.rowLabel}>Vault Storage & Custody</Text>
          <Text style={styles.freeFeeValue}>FREE (Zero Fee)</Text>
        </View>
      </View>

      {/* 3. Divider */}
      <View style={styles.divider} />

      {/* 4. Total Payable */}
      <View style={styles.totalRow}>
        <View style={styles.totalLeft}>
          <Text style={styles.totalHeader}>TOTAL PAYABLE</Text>
          <Text style={styles.inclusiveText}>
            {isSubscriptionPlan
              ? 'First installment (Auto-Debit setup)'
              : 'Inclusive of all applicable taxes'}
          </Text>
        </View>
        <Text style={styles.totalAmount}>{formattedTotal}</Text>
      </View>

      {/* 5. Separator & Brinks India Insured Assurance */}
      <View style={styles.dashedSeparator} />
      <View style={styles.assuranceRow}>
        <Icon name="shield" size={moderateScale(15)} color="#EAB308" />
        <Text style={styles.assuranceText}>
          100% Insured • Free Vault Storage by Brinks India
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(20),
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(16),
    paddingBottom: moderateScale(14),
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
    marginBottom: moderateScale(14),
  },
  headerLeft: {
    flex: 1,
  },
  cardTitle: {
    fontSize: responsiveFontSize(16),
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.2,
  },
  orderRefText: {
    fontSize: responsiveFontSize(12),
    fontWeight: '500',
    color: '#64748B',
    marginTop: moderateScale(2),
  },
  verifiedBadge: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    paddingHorizontal: moderateScale(8),
    paddingVertical: moderateScale(4),
    borderRadius: moderateScale(8),
  },
  verifiedText: {
    fontSize: responsiveFontSize(10.5),
    fontWeight: '700',
    color: '#047857',
  },
  breakdownList: {
    gap: moderateScale(8),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowLabel: {
    fontSize: responsiveFontSize(13),
    fontWeight: '500',
    color: '#64748B',
  },
  rowValue: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '600',
    color: '#0F172A',
  },
  rowValueHighlight: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '800',
    color: '#54122C',
  },
  autoPayValue: {
    fontSize: responsiveFontSize(13),
    fontWeight: '700',
    color: '#059669',
  },
  gstLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
  },
  infoIconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  freeFeeValue: {
    fontSize: responsiveFontSize(13),
    fontWeight: '800',
    color: '#059669',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: moderateScale(12),
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  totalLeft: {
    flex: 1,
  },
  totalHeader: {
    fontSize: responsiveFontSize(12),
    fontWeight: '800',
    color: '#475569',
    letterSpacing: 0.5,
  },
  inclusiveText: {
    fontSize: responsiveFontSize(10.5),
    color: '#94A3B8',
    marginTop: moderateScale(2),
  },
  totalAmount: {
    fontSize: responsiveFontSize(21),
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.3,
  },
  dashedSeparator: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: moderateScale(12),
  },
  assuranceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
    paddingTop: moderateScale(2),
  },
  assuranceText: {
    fontSize: responsiveFontSize(11.5),
    fontWeight: '600',
    color: '#334155',
  },
});

export default InvoiceBreakdownCard;
