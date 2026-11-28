/**
 * DigitGold - KYC Verification Screen (2-Tab Layout: PAN Card & Selfie)
 * Tab 1: PAN Card Verification
 * Tab 2: Live Selfie / Face Verification
 * Tab switching workflow, zero drop shadows & optimized native scrolling
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../assets';
import { Icon } from '../../../components/Icon';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';
import { useKycViewModel } from '../viewmodels/useKycViewModel';
import {
  PanVerificationSection,
  SelfieVerificationSection,
} from '../components';
import type { KycVerificationScreenProps } from '../../../types/features/profile';

export type { KycVerificationScreenProps } from '../../../types/features/profile';

export const KycVerificationScreen: React.FC<KycVerificationScreenProps> = ({
  onBack,
  onVerificationComplete,
}) => {
  const {
    activeTab,
    setActiveTab,
    panNumber,
    panName,
    setPanName,
    panDob,
    setPanDob,
    panUploaded,
    panVerified,
    panError,
    handlePanChange,
    handleUploadPan,
    handleProceedToSelfie,
    selfieCaptured,
    isScanningFace,
    livenessPassed,
    handleCaptureSelfie,
    handleRetakeSelfie,
    isSubmitting,
    verificationSuccess,
    successMessage,
    handleSubmitVerification,
  } = useKycViewModel({
    onBack,
    onVerificationComplete,
  });

  return (
    <View style={styles.rootContainer}>
      {/* Background silk ribbon image - pointerEvents="none" prevents touch interception */}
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
          <Text style={styles.headerTitle}>KYC Verification</Text>
          <View style={styles.trustBadge}>
            <Icon name="verified" size={moderateScale(12)} color="#059669" />
            <Text style={styles.trustBadgeText}>256-Bit SSL</Text>
          </View>
        </View>

        {/* Top 2-Tab Switcher: 1. PAN Card | 2. Selfie / Face Check */}
        <View style={styles.tabBarWrapper}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setActiveTab('pan')}
            style={[styles.tabButton, activeTab === 'pan' && styles.tabButtonActive]}
          >
            <Text style={[styles.tabText, activeTab === 'pan' && styles.tabTextActive]}>
              PAN Card
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setActiveTab('selfie')}
            style={[styles.tabButton, activeTab === 'selfie' && styles.tabButtonActive]}
          >
            <Text style={[styles.tabText, activeTab === 'selfie' && styles.tabTextActive]}>
              Selfie / Face Check
            </Text>
          </TouchableOpacity>
        </View>

        {/* Smooth Scroll Content without gap */}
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
          {/* TAB 1: PAN Card Section */}
          {activeTab === 'pan' && (
            <View style={styles.tabContentBlock}>
              <PanVerificationSection
                panNumber={panNumber}
                panName={panName}
                panDob={panDob}
                panUploaded={panUploaded}
                panVerified={panVerified}
                panError={panError}
                onPanChange={handlePanChange}
                onNameChange={setPanName}
                onDobChange={setPanDob}
                onUploadPan={handleUploadPan}
              />

              {/* Proceed to Selfie CTA */}
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={handleProceedToSelfie}
                style={styles.primaryCtaBtn}
                accessibilityRole="button"
                accessibilityLabel="Proceed to Selfie Verification"
              >
                <Text style={styles.primaryCtaBtnText}>Continue to Face Verification →</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* TAB 2: Selfie / Face Verification Section */}
          {activeTab === 'selfie' && (
            <View style={styles.tabContentBlock}>
              <SelfieVerificationSection
                selfieCaptured={selfieCaptured}
                isScanningFace={isScanningFace}
                livenessPassed={livenessPassed}
                onCaptureSelfie={handleCaptureSelfie}
                onRetakeSelfie={handleRetakeSelfie}
              />

              {/* Final Submit KYC Verification CTA */}
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={handleSubmitVerification}
                disabled={isSubmitting}
                style={styles.primaryCtaBtn}
                accessibilityRole="button"
                accessibilityLabel="Submit KYC for instant verification"
              >
                {isSubmitting ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <Text style={styles.primaryCtaBtnText}>Submit KYC for Instant Verification</Text>
                )}
              </TouchableOpacity>
            </View>
          )}

          {/* Govt. Compliance & Security Notice */}
          <View style={styles.complianceCard}>
            <Icon name="verified" size={moderateScale(16)} color="#059669" />
            <Text style={styles.complianceText}>
              Govt. Compliant: Mandatory under Prevention of Money Laundering Act (PMLA) and RBI directives for 24K pure digital gold custody & physical delivery.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>

      {/* Verification Success Modal */}
      <Modal visible={verificationSuccess} transparent animationType="fade">
        <View style={styles.successModalOverlay}>
          <View style={styles.successModalBox}>
            <View style={styles.successCheckCircle}>
              <Icon name="check" size={moderateScale(32)} color="#FFFFFF" />
            </View>
            <Text style={styles.successModalTitle}>KYC Verification Successful!</Text>
            <Text style={styles.successModalDesc}>
              {successMessage || 'Your PAN and Face Liveness have been verified. Your profile is now 100% complete.'}
            </Text>
            <View style={styles.goldBadgeBox}>
              <Text style={styles.goldBadgeBoxText}>★ BIS 24K 999 Compliance Verified</Text>
            </View>
          </View>
        </View>
      </Modal>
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
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: responsiveFontSize(18.5),
    fontWeight: '800',
    color: '#35101F',
  },
  trustBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
    paddingHorizontal: moderateScale(8),
    paddingVertical: moderateScale(4),
    borderRadius: moderateScale(10),
    backgroundColor: '#ECFDF5',
    borderWidth: 0.5,
    borderColor: '#A7F3D0',
  },
  trustBadgeText: {
    fontSize: responsiveFontSize(10.5),
    fontWeight: '700',
    color: '#059669',
  },
  tabBarWrapper: {
    flexDirection: 'row',
    backgroundColor: '#F5EFE6',
    borderRadius: moderateScale(12),
    padding: moderateScale(4),
    marginHorizontal: moderateScale(16),
    marginBottom: moderateScale(12),
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
    paddingVertical: moderateScale(9),
    borderRadius: moderateScale(10),
  },
  tabButtonActive: {
    backgroundColor: '#4A0E25', // Imperial Wine
  },
  tabDot: {
    width: moderateScale(18),
    height: moderateScale(18),
    borderRadius: moderateScale(9),
    backgroundColor: '#E2D9CC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabDotDone: {
    backgroundColor: '#059669',
  },
  tabDotNum: {
    fontSize: responsiveFontSize(10),
    fontWeight: '800',
    color: '#64748B',
  },
  tabDotNumActive: {
    color: '#92400E',
  },
  tabText: {
    fontSize: responsiveFontSize(12.5),
    fontWeight: '700',
    color: '#64748B',
  },
  tabTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: moderateScale(16),
    paddingBottom: moderateScale(100),
  },
  tabContentBlock: {
    marginBottom: moderateScale(10),
  },
  primaryCtaBtn: {
    backgroundColor: '#4A0E25',
    paddingVertical: moderateScale(14),
    borderRadius: moderateScale(14),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: moderateScale(6),
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.4)',
  },
  primaryCtaBtnText: {
    fontSize: responsiveFontSize(14.5),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  regulatoryCard: {
    flexDirection: 'row',
    gap: moderateScale(10),
    backgroundColor: '#ECFDF5',
    borderRadius: moderateScale(12),
    padding: moderateScale(12),
    marginTop: moderateScale(14),
    marginBottom: moderateScale(16),
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  regulatoryText: {
    flex: 1,
    fontSize: responsiveFontSize(11),
    color: '#065F46',
    lineHeight: 16,
    fontWeight: '500',
  },
  successModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: moderateScale(24),
  },
  successModalBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(24),
    padding: moderateScale(24),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F3E8CE',
  },
  successCheckCircle: {
    width: moderateScale(60),
    height: moderateScale(60),
    borderRadius: moderateScale(30),
    backgroundColor: '#059669',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(16),
  },
  successModalTitle: {
    fontSize: responsiveFontSize(19),
    fontWeight: '800',
    color: '#065F46',
    textAlign: 'center',
    marginBottom: moderateScale(8),
  },
  successModalDesc: {
    fontSize: responsiveFontSize(13),
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: moderateScale(16),
  },
  goldBadgeBox: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(6),
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  goldBadgeBoxText: {
    fontSize: responsiveFontSize(11.5),
    fontWeight: '700',
    color: '#92400E',
  },
  complianceCard: {
    flexDirection: 'row',
    gap: moderateScale(10),
    backgroundColor: '#ECFDF5',
    borderRadius: moderateScale(12),
    padding: moderateScale(12),
    marginTop: moderateScale(14),
    marginBottom: moderateScale(16),
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  complianceText: {
    flex: 1,
    fontSize: responsiveFontSize(11.5),
    color: '#065F46',
    lineHeight: 16,
    fontWeight: '500',
  },
});
