/**
 * DigitGold - Aadhaar Verification Section
 * 12-digit Aadhaar input, Paperless OTP verification, and front/back photo upload simulation
 */

import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { Icon } from '../../../components/Icon';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';

export interface AadhaarVerificationSectionProps {
  aadhaarNumber: string;
  aadhaarMethod: 'otp' | 'upload';
  aadhaarOtp: string;
  isOtpSent: boolean;
  aadhaarVerified: boolean;
  aadhaarFrontUploaded: boolean;
  aadhaarBackUploaded: boolean;
  aadhaarError: string | null;
  onMethodChange: (method: 'otp' | 'upload') => void;
  onAadhaarChange: (text: string) => void;
  onOtpChange: (text: string) => void;
  onSendOtp: () => void;
  onVerifyOtp: () => void;
  onUploadFront: () => void;
  onUploadBack: () => void;
}

export const AadhaarVerificationSection: React.FC<AadhaarVerificationSectionProps> = ({
  aadhaarNumber,
  aadhaarMethod,
  aadhaarOtp,
  isOtpSent,
  aadhaarVerified,
  aadhaarFrontUploaded,
  aadhaarBackUploaded,
  aadhaarError,
  onMethodChange,
  onAadhaarChange,
  onOtpChange,
  onSendOtp,
  onVerifyOtp,
  onUploadFront,
  onUploadBack,
}) => {
  return (
    <View style={styles.container}>
      {/* Step Header */}
      <View style={styles.sectionHeader}>
        <View style={styles.stepBadge}>
          <Text style={styles.stepBadgeText}>STEP 2</Text>
        </View>
        <Text style={styles.sectionTitle}>Aadhaar Card Verification</Text>
      </View>
      <Text style={styles.sectionSubtitle}>
        UIDAI verified paperless e-KYC via OTP or photo upload.
      </Text>

      {/* Method Tabs: OTP vs Upload */}
      <View style={styles.methodToggleRow}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onMethodChange('otp')}
          style={[styles.methodTab, aadhaarMethod === 'otp' && styles.methodTabActive]}
        >
          <Text style={[styles.methodTabText, aadhaarMethod === 'otp' && styles.methodTabTextActive]}>
            Instant OTP (Recommended)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onMethodChange('upload')}
          style={[styles.methodTab, aadhaarMethod === 'upload' && styles.methodTabActive]}
        >
          <Text style={[styles.methodTabText, aadhaarMethod === 'upload' && styles.methodTabTextActive]}>
            Upload Card Photo
          </Text>
        </TouchableOpacity>
      </View>

      {/* Aadhaar Number Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>12-Digit Aadhaar Number</Text>
        <View style={[styles.inputBox, aadhaarError ? styles.inputBoxError : null]}>
          <TextInput
            value={aadhaarNumber}
            onChangeText={onAadhaarChange}
            placeholder="XXXX XXXX XXXX"
            placeholderTextColor="#94A3B8"
            keyboardType="number-pad"
            maxLength={14}
            style={styles.textInput}
          />
          {aadhaarVerified ? (
            <View style={styles.verifiedIconWrap}>
              <Icon name="check" size={moderateScale(14)} color="#059669" />
            </View>
          ) : null}
        </View>
        {aadhaarError ? <Text style={styles.errorText}>{aadhaarError}</Text> : null}
      </View>

      {/* Flow A: OTP Mode */}
      {aadhaarMethod === 'otp' ? (
        <View style={styles.otpContainer}>
          {!isOtpSent ? (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={onSendOtp}
              style={styles.actionBtn}
              accessibilityRole="button"
              accessibilityLabel="Send OTP to Aadhaar registered mobile"
            >
              <Text style={styles.actionBtnText}>Send OTP to Registered Mobile</Text>
            </TouchableOpacity>
          ) : (
            <View>
              <Text style={styles.otpNotice}>
                Enter the 6-digit OTP sent to your Aadhaar-linked mobile number:
              </Text>
              <View style={styles.otpRow}>
                <View style={[styles.inputBox, { flex: 1 }]}>
                  <TextInput
                    value={aadhaarOtp}
                    onChangeText={onOtpChange}
                    placeholder="Enter 6-digit OTP"
                    placeholderTextColor="#94A3B8"
                    keyboardType="number-pad"
                    maxLength={6}
                    style={styles.textInput}
                  />
                </View>
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={onVerifyOtp}
                  style={[styles.verifyOtpBtn, aadhaarVerified && styles.verifyOtpBtnDone]}
                >
                  <Text style={styles.verifyOtpBtnText}>
                    {aadhaarVerified ? 'Verified ✓' : 'Verify OTP'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      ) : (
        /* Flow B: Upload Mode */
        <View style={styles.uploadRow}>
          {/* Front Card */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onUploadFront}
            style={[styles.miniUploadCard, aadhaarFrontUploaded && styles.miniUploadCardDone]}
          >
            <Icon
              name={aadhaarFrontUploaded ? 'check' : 'upload'}
              size={moderateScale(16)}
              color={aadhaarFrontUploaded ? '#059669' : '#4A0E25'}
            />
            <Text style={styles.miniUploadTitle}>
              {aadhaarFrontUploaded ? 'Aadhaar Front ✓' : 'Upload Front'}
            </Text>
          </TouchableOpacity>

          {/* Back Card */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onUploadBack}
            style={[styles.miniUploadCard, aadhaarBackUploaded && styles.miniUploadCardDone]}
          >
            <Icon
              name={aadhaarBackUploaded ? 'check' : 'upload'}
              size={moderateScale(16)}
              color={aadhaarBackUploaded ? '#059669' : '#4A0E25'}
            />
            <Text style={styles.miniUploadTitle}>
              {aadhaarBackUploaded ? 'Aadhaar Back ✓' : 'Upload Back'}
            </Text>
          </TouchableOpacity>
        </View>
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
    marginBottom: moderateScale(12),
    lineHeight: 17,
  },
  methodToggleRow: {
    flexDirection: 'row',
    backgroundColor: '#FAF5EC',
    borderRadius: moderateScale(10),
    padding: moderateScale(3),
    marginBottom: moderateScale(12),
  },
  methodTab: {
    flex: 1,
    paddingVertical: moderateScale(7),
    alignItems: 'center',
    borderRadius: moderateScale(8),
  },
  methodTabActive: {
    backgroundColor: '#4A0E25',
  },
  methodTabText: {
    fontSize: responsiveFontSize(11.5),
    fontWeight: '700',
    color: '#64748B',
  },
  methodTabTextActive: {
    color: '#FFFFFF',
  },
  inputGroup: {
    marginBottom: moderateScale(10),
  },
  label: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: '#334155',
    marginBottom: moderateScale(6),
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAF7F2',
    borderWidth: 1,
    borderColor: '#E7DEC8',
    borderRadius: moderateScale(10),
    paddingHorizontal: moderateScale(12),
    height: moderateScale(44),
  },
  inputBoxError: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  textInput: {
    flex: 1,
    fontSize: responsiveFontSize(13.5),
    fontWeight: '600',
    color: '#1E293B',
    paddingVertical: 0,
  },
  verifiedIconWrap: {
    marginLeft: moderateScale(6),
  },
  errorText: {
    fontSize: responsiveFontSize(11),
    color: '#EF4444',
    marginTop: moderateScale(4),
    fontWeight: '600',
  },
  otpContainer: {
    marginTop: moderateScale(6),
  },
  actionBtn: {
    backgroundColor: '#4A0E25',
    paddingVertical: moderateScale(11),
    borderRadius: moderateScale(10),
    alignItems: 'center',
  },
  actionBtnText: {
    fontSize: responsiveFontSize(12.5),
    fontWeight: '700',
    color: '#FFFFFF',
  },
  otpNotice: {
    fontSize: responsiveFontSize(11.5),
    color: '#475569',
    marginBottom: moderateScale(8),
  },
  otpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
  },
  verifyOtpBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: moderateScale(16),
    height: moderateScale(44),
    borderRadius: moderateScale(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyOtpBtnDone: {
    backgroundColor: '#059669',
  },
  verifyOtpBtnText: {
    fontSize: responsiveFontSize(12),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  uploadRow: {
    flexDirection: 'row',
    gap: moderateScale(10),
    marginTop: moderateScale(6),
  },
  miniUploadCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E7DEC8',
    borderStyle: 'dashed',
    borderRadius: moderateScale(10),
    paddingVertical: moderateScale(14),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFDF9',
    gap: moderateScale(6),
  },
  miniUploadCardDone: {
    borderColor: '#A7F3D0',
    backgroundColor: '#F0FDF4',
    borderStyle: 'solid',
  },
  miniUploadTitle: {
    fontSize: responsiveFontSize(11.5),
    fontWeight: '700',
    color: '#35101F',
  },
});
