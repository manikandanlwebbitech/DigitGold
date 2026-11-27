/**
 * DigitGold - PAN Verification Section
 * Input fields, auto-uppercase formatting, regex validation, and front photo upload simulation
 */

import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { Icon } from '../../../components/Icon';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';

export interface PanVerificationSectionProps {
  panNumber: string;
  panName: string;
  panDob: string;
  panUploaded: boolean;
  panVerified: boolean;
  panError: string | null;
  onPanChange: (text: string) => void;
  onNameChange: (text: string) => void;
  onDobChange: (text: string) => void;
  onUploadPan: () => void;
}

export const PanVerificationSection: React.FC<PanVerificationSectionProps> = ({
  panNumber,
  panName,
  panDob,
  panUploaded,
  panVerified,
  panError,
  onPanChange,
  onNameChange,
  onDobChange,
  onUploadPan,
}) => {
  return (
    <View style={styles.container}>
      {/* Step Header */}
      <View style={styles.sectionHeader}>
        <View style={styles.stepBadge}>
          <Text style={styles.stepBadgeText}>STEP 1</Text>
        </View>
        <Text style={styles.sectionTitle}>Permanent Account Number (PAN)</Text>
      </View>
      <Text style={styles.sectionSubtitle}>
        Enter your 10-digit alphanumeric PAN exactly as registered with the Income Tax Department.
      </Text>

      {/* PAN Number Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>PAN Card Number</Text>
        <View style={[styles.inputBox, panError ? styles.inputBoxError : null]}>
          <TextInput
            value={panNumber}
            onChangeText={onPanChange}
            placeholder="e.g. ABCDE1234F"
            placeholderTextColor="#94A3B8"
            autoCapitalize="characters"
            maxLength={10}
            style={styles.textInput}
          />
          {panVerified && !panError ? (
            <View style={styles.verifiedIconWrap}>
              <Icon name="check" size={moderateScale(14)} color="#059669" />
            </View>
          ) : null}
        </View>
        {panError ? <Text style={styles.errorText}>{panError}</Text> : null}
      </View>

      {/* Name on PAN */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Full Name (as printed on PAN)</Text>
        <View style={styles.inputBox}>
          <TextInput
            value={panName}
            onChangeText={onNameChange}
            placeholder="e.g. MUTHU RAMANATHAN"
            placeholderTextColor="#94A3B8"
            autoCapitalize="characters"
            style={styles.textInput}
          />
        </View>
      </View>

      {/* Date of Birth */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Date of Birth (DD/MM/YYYY)</Text>
        <View style={styles.inputBox}>
          <TextInput
            value={panDob}
            onChangeText={onDobChange}
            placeholder="DD/MM/YYYY"
            placeholderTextColor="#94A3B8"
            keyboardType="numbers-and-punctuation"
            maxLength={10}
            style={styles.textInput}
          />
        </View>
      </View>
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
  inputGroup: {
    marginBottom: moderateScale(12),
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
  uploadCard: {
    backgroundColor: '#FFFDF9',
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: '#F3E8CE',
    borderStyle: 'dashed',
    padding: moderateScale(14),
    marginTop: moderateScale(6),
  },
  uploadCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
    marginBottom: moderateScale(4),
  },
  uploadCardTitle: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '800',
    color: '#35101F',
    flex: 1,
  },
  uploadedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(3),
    backgroundColor: '#ECFDF5',
    paddingHorizontal: moderateScale(8),
    paddingVertical: moderateScale(2),
    borderRadius: moderateScale(10),
    borderWidth: 0.5,
    borderColor: '#A7F3D0',
  },
  uploadedPillText: {
    fontSize: responsiveFontSize(10.5),
    fontWeight: '700',
    color: '#059669',
  },
  uploadCardDesc: {
    fontSize: responsiveFontSize(11),
    color: '#64748B',
    marginBottom: moderateScale(12),
    lineHeight: 15,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(8),
    backgroundColor: '#4A0E25', // Imperial Wine CTA
    paddingVertical: moderateScale(11),
    borderRadius: moderateScale(10),
  },
  uploadButtonSuccess: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  uploadButtonText: {
    fontSize: responsiveFontSize(12.5),
    fontWeight: '700',
    color: '#FFFFFF',
  },
  uploadButtonTextSuccess: {
    color: '#059669',
  },
});
