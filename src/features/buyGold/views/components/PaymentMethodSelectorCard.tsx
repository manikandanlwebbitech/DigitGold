/**
 * DigitGold - Payment Method Selector Card Component
 * Allows selecting UPI (with GPay, PhonePe, Paytm, BHIM chips),
 * Debit / Credit Card, and Net Banking options.
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale, responsiveFontSize } from '../../../../utils/responsive';

export type PaymentMethodType = 'upi' | 'card' | 'netbanking';

export interface PaymentMethodSelectorCardProps {
  selectedMethod: PaymentMethodType;
  onSelectMethod: (method: PaymentMethodType) => void;
  selectedUpiApp: string;
  onSelectUpiApp: (app: string) => void;
}

export const PaymentMethodSelectorCard: React.FC<PaymentMethodSelectorCardProps> = ({
  selectedMethod,
  onSelectMethod,
  selectedUpiApp,
  onSelectUpiApp,
}) => {
  const upiApps = ['GPay', 'PhonePe', 'Paytm', 'BHIM'];

  return (
    <View style={styles.cardContainer}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Select Payment Method</Text>
        <Text style={styles.fastVerifiedBadge}>Fast & Auto-Verified</Text>
      </View>

      <View style={styles.methodsList}>
        {/* 1. UPI Option (Selected by Default) */}
        <TouchableOpacity
          style={[
            styles.methodBox,
            selectedMethod === 'upi' && styles.methodBoxSelected,
          ]}
          onPress={() => onSelectMethod('upi')}
          activeOpacity={0.85}
        >
          <View style={styles.methodHeaderRow}>
            {/* Custom Radio Button */}
            <View style={styles.radioOuter}>
              {selectedMethod === 'upi' && <View style={styles.radioInner} />}
            </View>

            <Text style={styles.methodTitle}>UPI (Instant & 0% Fee)</Text>

            <View style={styles.recommendedBadge}>
              <Text style={styles.recommendedText}>RECOMMENDED</Text>
            </View>
          </View>

          {/* UPI App Chips */}
          <View style={styles.upiAppsRow}>
            {upiApps.map((app) => {
              const isAppActive = selectedUpiApp === app;
              return (
                <TouchableOpacity
                  key={app}
                  style={[
                    styles.upiChip,
                    isAppActive && styles.upiChipActive,
                  ]}
                  onPress={() => {
                    onSelectMethod('upi');
                    onSelectUpiApp(app);
                  }}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.upiChipText,
                      isAppActive && styles.upiChipTextActive,
                    ]}
                  >
                    {app}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </TouchableOpacity>

        {/* 2. Debit / Credit Card Option */}
        <TouchableOpacity
          style={[
            styles.methodBox,
            selectedMethod === 'card' && styles.methodBoxSelected,
          ]}
          onPress={() => onSelectMethod('card')}
          activeOpacity={0.85}
        >
          <View style={styles.methodRowWithSub}>
            <View style={styles.radioOuter}>
              {selectedMethod === 'card' && <View style={styles.radioInner} />}
            </View>

            <View style={styles.methodTitleWrapper}>
              <Text style={styles.methodTitle}>Debit / Credit Card</Text>
              <Text style={styles.methodSubtitle}>
                Visa, Mastercard, RuPay & Maestro
              </Text>
            </View>

            <Icon
              name="chevronRight"
              size={moderateScale(18)}
              color="#94A3B8"
            />
          </View>
        </TouchableOpacity>

        {/* 3. Net Banking Option */}
        <TouchableOpacity
          style={[
            styles.methodBox,
            selectedMethod === 'netbanking' && styles.methodBoxSelected,
          ]}
          onPress={() => onSelectMethod('netbanking')}
          activeOpacity={0.85}
        >
          <View style={styles.methodRowWithSub}>
            <View style={styles.radioOuter}>
              {selectedMethod === 'netbanking' && <View style={styles.radioInner} />}
            </View>

            <View style={styles.methodTitleWrapper}>
              <Text style={styles.methodTitle}>Net Banking</Text>
              <Text style={styles.methodSubtitle}>
                HDFC, SBI, ICICI, Axis & 50+ Banks
              </Text>
            </View>

            <Icon
              name="chevronRight"
              size={moderateScale(18)}
              color="#94A3B8"
            />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(20),
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(16),
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#54122C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: moderateScale(16),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: moderateScale(14),
  },
  headerTitle: {
    fontSize: responsiveFontSize(16),
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.2,
  },
  fastVerifiedBadge: {
    fontSize: responsiveFontSize(12),
    fontWeight: '600',
    color: '#701A3A',
  },
  methodsList: {
    gap: moderateScale(10),
  },
  methodBox: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: moderateScale(14),
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(12),
    backgroundColor: '#FFFFFF',
  },
  methodBoxSelected: {
    borderColor: '#54122C',
    borderWidth: 1.5,
    backgroundColor: '#FFFFFF',
  },
  methodHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioOuter: {
    width: moderateScale(20),
    height: moderateScale(20),
    borderRadius: moderateScale(10),
    borderWidth: 2,
    borderColor: '#54122C',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: moderateScale(10),
  },
  radioInner: {
    width: moderateScale(10),
    height: moderateScale(10),
    borderRadius: moderateScale(5),
    backgroundColor: '#54122C',
  },
  methodTitle: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '700',
    color: '#0F172A',
    flex: 1,
  },
  recommendedBadge: {
    paddingHorizontal: moderateScale(7),
    paddingVertical: moderateScale(3),
    borderRadius: moderateScale(6),
  },
  recommendedText: {
    fontSize: responsiveFontSize(9.5),
    fontWeight: '800',
    color: '#047857',
    letterSpacing: 0.3,
  },
  upiAppsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
    marginTop: moderateScale(10),
    paddingLeft: moderateScale(30),
  },
  upiChip: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: moderateScale(8),
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(5),
    backgroundColor: '#FAFAFA',
  },
  upiChipActive: {
    borderColor: '#54122C',
    backgroundColor: '#FFF0F5',
  },
  upiChipText: {
    fontSize: responsiveFontSize(11.5),
    fontWeight: '600',
    color: '#334155',
  },
  upiChipTextActive: {
    color: '#54122C',
    fontWeight: '700',
  },
  methodRowWithSub: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  methodTitleWrapper: {
    flex: 1,
  },
  methodSubtitle: {
    fontSize: responsiveFontSize(11),
    color: '#64748B',
    marginTop: moderateScale(2),
  },
});

export default PaymentMethodSelectorCard;
