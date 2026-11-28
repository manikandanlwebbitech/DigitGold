/**
 * DigitGold - Invoice & Payment Screen (MVVM - View Layer)
 * Implements reference UI:
 * - App background image with transparent safe area
 * - Header: Back arrow + "Invoice & Payment" + Bell dot & Avatar 'M'
 * - Clean Live Gold rate banner
 * - Card 1: Invoice & Breakdown (Order Ref, Verified 24K badge, itemized breakdown, Total Payable, Brinks India assurance)
 * - Card 2: Select Payment Method (UPI with GPay/PhonePe/Paytm/BHIM chips, Cards, Net Banking)
 * - Trust seal: 256-Bit Bank-Grade SSL Secured Transaction
 * - CTA Button: "Pay ₹5,000.00 Securely →"
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../../assets';
import { Icon } from '../../../../components/Icon';
import { AppHeader } from '../../../../components/AppHeader';
import { color } from '../../../../designs/palettes';
import { moderateScale, responsiveFontSize } from '../../../../utils/responsive';
import { useGoldRates } from '../../../../hooks/useGoldRates';
import type { InvoicePaymentScreenProps } from '../../../../types/features/buyGold';
export type { InvoicePaymentScreenProps } from '../../../../types/features/buyGold';
import {
  LiveRatePulseBanner,
  InvoiceBreakdownCard,
  PaymentMethodSelectorCard,
  PaymentMethodType,
} from '../components';

export const InvoicePaymentScreen: React.FC<InvoicePaymentScreenProps> = ({
  onBack,
  onPaySuccess,
  orderDetails,
}) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>('upi');
  const [selectedUpiApp, setSelectedUpiApp] = useState<string>('GPay');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const rateState = useGoldRates();
  const latestRate = rateState.rates?.rows[rateState.rates.rows.length - 1];

  // Defaults fallback matching the exact reference screenshot
  const orderRef = orderDetails?.orderRef || '#GLD-92841';
  const totalAmount = orderDetails?.amount || 5000;
  const grams = orderDetails?.grams ? orderDetails.grams.toFixed(4) : '0.6485';
  const goldValue = orderDetails?.goldValue || 4854.37;
  const gst = orderDetails?.gst || 145.63;
  const purityText = orderDetails?.purityText || '24K (99.9% Pure Gold)';

  const formattedPayAmount = `₹${totalAmount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      if (onPaySuccess) {
        onPaySuccess();
      }
    }, 1200);
  };

  return (
    <View style={styles.rootContainer}>
      {/* Background silk ribbon image covering the entire screen */}
      <Image
        source={backgroundImage}
        style={styles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="dark-content" />

        {/* Top Header: ← Invoice & Payment + Bell dot & Avatar 'M' */}
        <AppHeader
          title="Invoice & Payment"
          showBack={true}
          onBack={onBack}
        />

        <ScrollView
          style={{ flex: 1 }}
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled={true}
          scrollEventThrottle={16}
          canCancelContentTouches={true}
          bounces={true}
          overScrollMode="always"
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* 1. Live Gold Rate Pill Banner */}
          <LiveRatePulseBanner
            rate={latestRate ? latestRate.gold24_inr_per_10g / 10 : 0}
            isLoading={rateState.loading && !latestRate}
            offline={rateState.offline}
            rateDate={latestRate?.date}
          />

          {/* 2. Card 1: Invoice & Breakdown */}
          <InvoiceBreakdownCard
            orderRef={orderRef}
            purityText={purityText}
            allocatedWeight={grams}
            goldMarketValue={goldValue}
            gst={gst}
            totalPayable={totalAmount}
            planName={orderDetails?.planName}
            planType={orderDetails?.planType}
            duration={orderDetails?.duration}
            frequency={orderDetails?.frequency}
            installmentsText={orderDetails?.installmentsText}
            totalTargetValue={orderDetails?.totalTargetValue}
          />

          {/* 3. Card 2: Select Payment Method */}
          <PaymentMethodSelectorCard
            selectedMethod={selectedMethod}
            onSelectMethod={setSelectedMethod}
            selectedUpiApp={selectedUpiApp}
            onSelectUpiApp={setSelectedUpiApp}
          />

          {/* 4. Bank-Grade Security Assurance */}
          <View style={styles.securityRow}>
            <Icon name="lock" size={moderateScale(13)} color="#64748B" />
            <Text style={styles.securityText}>
              256-Bit Bank-Grade SSL Secured Transaction
            </Text>
          </View>

          {/* 5. Primary Action CTA: Pay ₹5,000.00 Securely → */}
          <TouchableOpacity
            style={styles.payButton}
            onPress={handlePay}
            disabled={isProcessing}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel={`Pay ${formattedPayAmount} Securely`}
          >
            {isProcessing ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <>
                <Text style={styles.payButtonText}>
                  Pay {formattedPayAmount} Securely
                </Text>
                <Icon
                  name="arrowRight"
                  size={moderateScale(18)}
                  color="#FFFFFF"
                />
              </>
            )}
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    position: 'relative',
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(4),
    paddingBottom: moderateScale(90),
  },
  securityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
    marginBottom: moderateScale(16),
  },
  securityText: {
    fontSize: responsiveFontSize(11.5),
    fontWeight: '500',
    color: '#64748B',
  },
  payButton: {
    backgroundColor: color.brand.primary,
    height: moderateScale(52),
    borderRadius: moderateScale(26),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(8),
    marginBottom: moderateScale(14),
  },
  payButtonText: {
    fontSize: responsiveFontSize(16),
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },
});

export default InvoicePaymentScreen;
