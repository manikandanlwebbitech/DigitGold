/**
 * DigitGold - Live Selfie & Face Verification Section
 * Viewfinder oval guide, liveness detection prompt, and photo capture simulation
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Icon } from '../../../components/Icon';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';

export interface SelfieVerificationSectionProps {
  selfieCaptured: boolean;
  isScanningFace: boolean;
  livenessPassed: boolean;
  onCaptureSelfie: () => void;
  onRetakeSelfie: () => void;
}

export const SelfieVerificationSection: React.FC<SelfieVerificationSectionProps> = ({
  selfieCaptured,
  isScanningFace,
  livenessPassed,
  onCaptureSelfie,
  onRetakeSelfie,
}) => {
  return (
    <View style={styles.container}>
      {/* Step Header */}
      <View style={styles.sectionHeader}>
        <View style={styles.stepBadge}>
          <Text style={styles.stepBadgeText}>STEP 3</Text>
        </View>
        <Text style={styles.sectionTitle}>Selfie / Face Verification</Text>
      </View>
      <Text style={styles.sectionSubtitle}>
        Live photo verification to confirm your identity against PAN & Aadhaar records.
      </Text>

      {/* Camera Viewfinder Oval Container */}
      <View style={styles.viewfinderContainer}>
        <View
          style={[
            styles.faceOval,
            selfieCaptured && styles.faceOvalSuccess,
            isScanningFace && styles.faceOvalScanning,
          ]}
        >
          {isScanningFace ? (
            <View style={styles.scanningWrap}>
              <ActivityIndicator size="large" color="#D4AF37" />
              <Text style={styles.scanningText}>Verifying Face Liveness...</Text>
            </View>
          ) : selfieCaptured ? (
            <View style={styles.capturedWrap}>
              <View style={styles.verifiedCheckCircle}>
                <Icon name="camera" size={moderateScale(24)} color="#FFFFFF" />
              </View>
              <Text style={styles.capturedText}>To to scan your face</Text>
            </View>
          ) : (
            <View style={styles.guideWrap}>
              <Icon name="camera" size={moderateScale(32)} color="#C9973B" />
              <Text style={styles.guideText}>Center your face in this oval</Text>
            </View>
          )}
        </View>
      </View>

      {/* Capture Guidelines */}
      <View style={styles.guidelinesBox}>
        <Text style={styles.guidelineItem}>• Ensure your face is clearly lit without strong shadows</Text>
        <Text style={styles.guidelineItem}>• Look straight into the camera and blink naturally</Text>
        <Text style={styles.guidelineItem}>• Remove masks, dark sunglasses, or hats</Text>
      </View>

      {/* Action Buttons */}
      {!selfieCaptured ? (
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onCaptureSelfie}
          disabled={isScanningFace}
          style={styles.captureBtn}
          accessibilityRole="button"
          accessibilityLabel="Capture live selfie"
        >
          <Icon name="camera" size={moderateScale(16)} color="#FFFFFF" />
          <Text style={styles.captureBtnText}>Capture Live Selfie</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onRetakeSelfie}
          style={styles.retakeBtn}
          accessibilityRole="button"
          accessibilityLabel="Retake selfie"
        >
          <Text style={styles.retakeBtnText}>Retake Selfie</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(16),
    padding: moderateScale(16),
    marginBottom: moderateScale(14),
    borderWidth: 1,
    borderColor: '#EFEAE2',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
    marginBottom: moderateScale(4),
  },
  stepBadge: {
    paddingHorizontal: moderateScale(8),
    paddingVertical: moderateScale(2),
    borderRadius: moderateScale(6),
    backgroundColor: '#FEF3C7',
  },
  stepBadgeText: {
    fontSize: responsiveFontSize(10),
    fontWeight: '800',
    color: '#92400E',
  },
  sectionTitle: {
    fontSize: responsiveFontSize(15),
    fontWeight: '800',
    color: '#35101F',
    flex: 1,
  },
  sectionSubtitle: {
    fontSize: responsiveFontSize(12),
    color: '#64748B',
    marginBottom: moderateScale(14),
    lineHeight: 17,
  },
  viewfinderContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: moderateScale(10),
  },
faceOval: {
  width: moderateScale(140),
  height: moderateScale(140),
  borderRadius: moderateScale(70),
  borderWidth: 2,
  borderColor: '#D4AF37',
  borderStyle: 'dashed',
  backgroundColor: '#FFFDF9',
  alignItems: 'center',
  justifyContent: 'center',
  padding: moderateScale(10),
},
  faceOvalScanning: {
    borderColor: '#D97706',
    borderStyle: 'solid',
    backgroundColor: '#FEF3C7',
  },
  faceOvalSuccess: {
    borderColor: '#10B981',
    borderStyle: 'solid',
    backgroundColor: '#ECFDF5',
  },
  scanningWrap: {
    alignItems: 'center',
    gap: moderateScale(8),
  },
  scanningText: {
    fontSize: responsiveFontSize(11.5),
    fontWeight: '700',
    color: '#92400E',
    textAlign: 'center',
  },
  capturedWrap: {
    alignItems: 'center',
    gap: moderateScale(5),
  },
  verifiedCheckCircle: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(4),
  },
  capturedText: {
    fontSize: responsiveFontSize(11.5),
    fontWeight: '800',
    color: '#065F46',
    textAlign: 'center',
  },
  capturedSubText: {
    fontSize: responsiveFontSize(10),
    color: '#047857',
    fontWeight: '600',
  },
  guideWrap: {
    alignItems: 'center',
    gap: moderateScale(8),
  },
  guideText: {
    fontSize: responsiveFontSize(11.5),
    fontWeight: '600',
    color: '#64748B',
    textAlign: 'center',
  },
  guidelinesBox: {
    backgroundColor: '#FAF7F2',
    borderRadius: moderateScale(10),
    padding: moderateScale(10),
    marginTop: moderateScale(10),
    marginBottom: moderateScale(14),
  },
  guidelineItem: {
    fontSize: responsiveFontSize(11),
    color: '#475569',
    lineHeight: 16,
    marginBottom: moderateScale(2),
  },
  captureBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(8),
    backgroundColor: '#4A0E25', // Imperial Wine
    paddingVertical: moderateScale(12),
    borderRadius: moderateScale(10),
  },
  captureBtnText: {
    fontSize: responsiveFontSize(13),
    fontWeight: '700',
    color: '#FFFFFF',
  },
  retakeBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1F5F9',
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  retakeBtnText: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: '#475569',
  },
});
