/**
 * DigitGold - About DigitGold Screen
 * Displays brand story, 24K BIS certifications, IDBI Trusteeship custody,
 * company details, and legal compliance policies.
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../assets';
import { Icon } from '../../../components/Icon';
import type { AboutDigitGoldScreenProps } from '../../../types/features/profile';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';

export type { AboutDigitGoldScreenProps } from '../../../types/features/profile';

export const AboutDigitGoldScreen: React.FC<AboutDigitGoldScreenProps> = ({ onBack }) => {
  const openPolicy = (title: string, desc: string) => {
    Alert.alert(title, desc);
  };

  return (
    <View style={styles.rootContainer}>
      <Image
        source={backgroundImage}
        style={styles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="dark-content" />

        {/* Top Header */}
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onBack}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Icon name="back" size={moderateScale(20)} color="#35101F" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>About DigitGold</Text>
          <View style={styles.headerPlaceholder} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled={true}
          scrollEventThrottle={16}
          canCancelContentTouches={true}
          bounces={true}
          overScrollMode="always"
        >
          {/* Brand Emblem & App Version */}
          <View style={styles.brandHeroCard}>
            <View style={styles.logoBadge}>
              <Icon name="sparkle" size={moderateScale(28)} color="#D4AF37" />
            </View>
            <Text style={styles.brandName}>DigitGold Reserve</Text>
            <Text style={styles.brandTagline}>India’s Most Trusted 24K Digital Gold Platform</Text>
            <View style={styles.versionPill}>
              <Text style={styles.versionPillText}>Version 2.4.0 (Build 108)</Text>
            </View>
          </View>

          {/* Pillars of Trust */}
          <Text style={styles.sectionTitle}>Pillars of Safety & Trust</Text>
          <View style={styles.pillarsContainer}>
            {/* Pillar 1 */}
            <View style={styles.pillarCard}>
              <View style={[styles.pillarIconCircle, { backgroundColor: '#FEF3C7' }]}>
                <Icon name="sparkle" size={moderateScale(18)} color="#B45309" />
              </View>
              <View style={styles.pillarContent}>
                <Text style={styles.pillarTitle}>24K 999.9 BIS Hallmarked</Text>
                <Text style={styles.pillarDesc}>
                  Every milligram you own is certified 99.9% pure gold, adhering to Bureau of Indian Standards (BIS) norms.
                </Text>
              </View>
            </View>

            {/* Pillar 2 */}
            <View style={styles.pillarCard}>
              <View style={[styles.pillarIconCircle, { backgroundColor: '#ECFDF5' }]}>
                <Icon name="shield" size={moderateScale(18)} color="#059669" />
              </View>
              <View style={styles.pillarContent}>
                <Text style={styles.pillarTitle}>100% Insured Custody</Text>
                <Text style={styles.pillarDesc}>
                  Physical gold is stored in world-class Brink’s & Sequel vaults with IDBI Trusteeship oversight and full transit insurance.
                </Text>
              </View>
            </View>

            {/* Pillar 3 */}
            <View style={styles.pillarCard}>
              <View style={[styles.pillarIconCircle, { backgroundColor: '#EFF6FF' }]}>
                <Icon name="creditCard" size={moderateScale(18)} color="#2563EB" />
              </View>
              <View style={styles.pillarContent}>
                <Text style={styles.pillarTitle}>Instant 24/7 Liquidity</Text>
                <Text style={styles.pillarDesc}>
                  Liquidate your digital gold into your linked bank account anytime at live, transparent market prices.
                </Text>
              </View>
            </View>
          </View>

          {/* Company Details */}
          <Text style={styles.sectionTitle}>Corporate Information</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Company</Text>
              <Text style={styles.infoValue}>DigitGold Reserves Pvt. Ltd.</Text>
            </View>
            <View style={styles.rowDivider} />

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>CIN</Text>
              <Text style={styles.infoValue}>U65999TN2024PTC184920</Text>
            </View>
            <View style={styles.rowDivider} />

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Security Trustee</Text>
              <Text style={styles.infoValue}>IDBI Trusteeship Services Ltd.</Text>
            </View>
            <View style={styles.rowDivider} />

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Vault Custodian</Text>
              <Text style={styles.infoValue}>Brink’s India & Sequel Logistics</Text>
            </View>
            <View style={styles.rowDivider} />

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Location</Text>
              <Text style={styles.infoValue}>Coimbatore, Tamil Nadu, India</Text>
            </View>
          </View>

          {/* Legal & Policies */}
          <Text style={styles.sectionTitle}>Legal & Compliance</Text>
          <View style={styles.policyCard}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() =>
                openPolicy(
                  'Terms of Service',
                  'DigitGold terms ensure transparent digital gold trading, 24K hallmarking, insured vault custody, and verified doorstep delivery.'
                )
              }
              style={styles.policyRow}
            >
              <Text style={styles.policyTitle}>Terms of Service</Text>
              <Icon name="chevronRight" size={moderateScale(16)} color="#94A3B8" />
            </TouchableOpacity>

            <View style={styles.rowDivider} />

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() =>
                openPolicy(
                  'Privacy Policy',
                  'We protect your financial identity with 256-bit encryption. Your KYC and bank account details are never shared with third parties.'
                )
              }
              style={styles.policyRow}
            >
              <Text style={styles.policyTitle}>Privacy Policy</Text>
              <Icon name="chevronRight" size={moderateScale(16)} color="#94A3B8" />
            </TouchableOpacity>

            <View style={styles.rowDivider} />

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() =>
                openPolicy(
                  'PMLA & Regulatory Compliance',
                  'Compliant with Prevention of Money Laundering Act (PMLA) guidelines and Reserve Bank of India (RBI) fintech directives.'
                )
              }
              style={styles.policyRow}
            >
              <Text style={styles.policyTitle}>Regulatory & PMLA Compliance</Text>
              <Icon name="chevronRight" size={moderateScale(16)} color="#94A3B8" />
            </TouchableOpacity>

            <View style={styles.rowDivider} />

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() =>
                openPolicy(
                  'BIS Hallmarking Guarantee',
                  'Every gram of gold is assayed and verified for 99.9% fineness with unique BIS certificate hallmark on delivery.'
                )
              }
              style={styles.policyRow}
            >
              <Text style={styles.policyTitle}>BIS Hallmark Certification</Text>
              <Icon name="chevronRight" size={moderateScale(16)} color="#94A3B8" />
            </TouchableOpacity>
          </View>

          {/* Copyright Footer */}
          <View style={styles.footerWrap}>
            <Text style={styles.footerText}>
              © 2026 DigitGold Reserves Private Limited. All rights reserved.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: '#FDFBF7',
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(12),
  },
  backButton: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(19),
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: '#F1E9DC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: responsiveFontSize(18),
    fontWeight: '800',
    color: '#35101F',
  },
  headerPlaceholder: {
    width: moderateScale(38),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: moderateScale(16),
    paddingBottom: moderateScale(100),
  },
  brandHeroCard: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(20),
    paddingVertical: moderateScale(22),
    paddingHorizontal: moderateScale(16),
    borderWidth: 1,
    borderColor: '#F1F5F9',
    marginTop: moderateScale(6),
    marginBottom: moderateScale(16),
  },
  logoBadge: {
    width: moderateScale(56),
    height: moderateScale(56),
    borderRadius: moderateScale(28),
    backgroundColor: '#35101F',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#D4AF37',
    marginBottom: moderateScale(12),
  },
  brandName: {
    fontSize: responsiveFontSize(19),
    fontWeight: '800',
    color: '#35101F',
    letterSpacing: -0.2,
    marginBottom: moderateScale(4),
  },
  brandTagline: {
    fontSize: responsiveFontSize(12),
    color: '#64748B',
    textAlign: 'center',
    marginBottom: moderateScale(10),
  },
  versionPill: {
    backgroundColor: '#FAF5EC',
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(4),
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: '#EFE7DA',
  },
  versionPillText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: '#713F12',
  },
  sectionTitle: {
    fontSize: responsiveFontSize(14.5),
    fontWeight: '800',
    color: '#35101F',
    marginBottom: moderateScale(10),
  },
  pillarsContainer: {
    gap: moderateScale(10),
    marginBottom: moderateScale(16),
  },
  pillarCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(16),
    padding: moderateScale(14),
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  pillarIconCircle: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(19),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: moderateScale(12),
  },
  pillarContent: {
    flex: 1,
  },
  pillarTitle: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: moderateScale(3),
  },
  pillarDesc: {
    fontSize: responsiveFontSize(12),
    color: '#64748B',
    lineHeight: 17,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(18),
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(8),
    borderWidth: 1,
    borderColor: '#F1F5F9',
    marginBottom: moderateScale(16),
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: moderateScale(11),
  },
  infoLabel: {
    fontSize: responsiveFontSize(12.5),
    fontWeight: '600',
    color: '#64748B',
  },
  infoValue: {
    fontSize: responsiveFontSize(12.5),
    fontWeight: '700',
    color: '#1E293B',
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#F8FAFC',
  },
  policyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(18),
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(4),
    borderWidth: 1,
    borderColor: '#F1F5F9',
    marginBottom: moderateScale(20),
  },
  policyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: moderateScale(14),
  },
  policyTitle: {
    fontSize: responsiveFontSize(13),
    fontWeight: '700',
    color: '#1E293B',
  },
  footerWrap: {
    alignItems: 'center',
    paddingBottom: moderateScale(20),
  },
  footerText: {
    fontSize: responsiveFontSize(11),
    color: '#94A3B8',
    textAlign: 'center',
  },
});
