/**
 * DigitGold - Security & PIN / Password Lock Screen
 * Features 4-digit Transaction PIN management, App Lock biometrics,
 * Password change, 2FA, and device session control.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Switch,
  StatusBar,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../assets';
import { Icon } from '../../../components/Icon';
import type { SecurityScreenProps } from '../../../types/features/profile';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';

export type { SecurityScreenProps } from '../../../types/features/profile';

export const SecurityScreen: React.FC<SecurityScreenProps> = ({ onBack }) => {
  // Biometric toggle
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  // PIN change state
  const [showPinModal, setShowPinModal] = useState(false);
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinSuccessMsg, setPinSuccessMsg] = useState('');

  // Password change state
  const [showPasswordSection, setShowPasswordSection] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordSuccessMsg, setPasswordSuccessMsg] = useState('');

  const handleSavePin = () => {
    if (newPin.length !== 4) {
      Alert.alert('Invalid PIN', 'PIN must be exactly 4 digits.');
      return;
    }
    if (newPin !== confirmPin) {
      Alert.alert('PIN Mismatch', 'New PIN and Confirm PIN do not match.');
      return;
    }
    setPinSuccessMsg('4-Digit Security PIN updated successfully!');
    setCurrentPin('');
    setNewPin('');
    setConfirmPin('');
    setShowPinModal(false);
    setTimeout(() => setPinSuccessMsg(''), 4000);
  };

  const handleSavePassword = () => {
    if (newPassword.length < 8) {
      Alert.alert('Weak Password', 'Password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Password Mismatch', 'Passwords do not match.');
      return;
    }
    setPasswordSuccessMsg('Account password changed successfully!');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowPasswordSection(false);
    setTimeout(() => setPasswordSuccessMsg(''), 4000);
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
          <Text style={styles.headerTitle}>Security & PIN Lock</Text>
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
          {pinSuccessMsg ? (
            <View style={styles.successBanner}>
              <Icon name="check" size={moderateScale(14)} color="#059669" />
              <Text style={styles.successBannerText}>{pinSuccessMsg}</Text>
            </View>
          ) : null}

          {passwordSuccessMsg ? (
            <View style={styles.successBanner}>
              <Icon name="check" size={moderateScale(14)} color="#059669" />
              <Text style={styles.successBannerText}>{passwordSuccessMsg}</Text>
            </View>
          ) : null}

          {/* Section 1: 4-Digit Security PIN */}
          <Text style={styles.sectionTitle}>Transaction Security PIN</Text>
          <View style={styles.card}>
            <View style={styles.rowBetween}>
              <View style={styles.cardLeft}>
                <Text style={styles.itemTitle}>4-Digit Security PIN</Text>
                <Text style={styles.itemSubtitle}>Required for selling gold & vault transfers</Text>
              </View>
              <View style={styles.pinMaskedBadge}>
                <Text style={styles.pinMaskedText}>••••</Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setShowPinModal(!showPinModal)}
              style={styles.actionBtnOutline}
            >
              <Text style={styles.actionBtnOutlineText}>
                {showPinModal ? 'Cancel' : 'Change 4-Digit PIN'}
              </Text>
            </TouchableOpacity>

            {/* Inline PIN Change Form */}
            {showPinModal && (
              <View style={styles.inlineForm}>
                <Text style={styles.formLabel}>Current PIN</Text>
                <View style={styles.inputBox}>
                  <TextInput
                    value={currentPin}
                    onChangeText={setCurrentPin}
                    placeholder="Enter current 4-digit PIN"
                    placeholderTextColor="#94A3B8"
                    keyboardType="number-pad"
                    maxLength={4}
                    secureTextEntry
                    style={styles.textInput}
                  />
                </View>

                <Text style={styles.formLabel}>New PIN</Text>
                <View style={styles.inputBox}>
                  <TextInput
                    value={newPin}
                    onChangeText={setNewPin}
                    placeholder="Enter new 4-digit PIN"
                    placeholderTextColor="#94A3B8"
                    keyboardType="number-pad"
                    maxLength={4}
                    secureTextEntry
                    style={styles.textInput}
                  />
                </View>

                <Text style={styles.formLabel}>Confirm New PIN</Text>
                <View style={styles.inputBox}>
                  <TextInput
                    value={confirmPin}
                    onChangeText={setConfirmPin}
                    placeholder="Re-enter new 4-digit PIN"
                    placeholderTextColor="#94A3B8"
                    keyboardType="number-pad"
                    maxLength={4}
                    secureTextEntry
                    style={styles.textInput}
                  />
                </View>

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={handleSavePin}
                  style={styles.saveBtn}
                >
                  <Text style={styles.saveBtnText}>Update PIN</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Section 2: Biometrics & App Lock */}
          <Text style={styles.sectionTitle}>App Lock & Biometrics</Text>
          <View style={styles.card}>
            <View style={styles.rowBetween}>
              <View style={styles.cardLeft}>
                <Text style={styles.itemTitle}>Biometric Authentication</Text>
                <Text style={styles.itemSubtitle}>Use Fingerprint / Face ID to unlock app</Text>
              </View>
              <Switch
                value={biometricEnabled}
                onValueChange={setBiometricEnabled}
                trackColor={{ false: '#E2E8F0', true: '#4A0E25' }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View style={styles.itemDivider} />

            <View style={styles.rowBetween}>
              <View style={styles.cardLeft}>
                <Text style={styles.itemTitle}>Two-Factor Authentication (2FA)</Text>
                <Text style={styles.itemSubtitle}>SMS OTP verification on every new login</Text>
              </View>
              <Switch
                value={twoFactorEnabled}
                onValueChange={setTwoFactorEnabled}
                trackColor={{ false: '#E2E8F0', true: '#4A0E25' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>

          {/* Section 3: Password Lock */}
          <Text style={styles.sectionTitle}>Password & Login</Text>
          <View style={styles.card}>
            <View style={styles.rowBetween}>
              <View style={styles.cardLeft}>
                <Text style={styles.itemTitle}>Account Password</Text>
                <Text style={styles.itemSubtitle}>Last changed 3 months ago</Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setShowPasswordSection(!showPasswordSection)}
              style={styles.actionBtnOutline}
            >
              <Text style={styles.actionBtnOutlineText}>
                {showPasswordSection ? 'Cancel' : 'Change Password'}
              </Text>
            </TouchableOpacity>

            {/* Inline Password Change Form */}
            {showPasswordSection && (
              <View style={styles.inlineForm}>
                <Text style={styles.formLabel}>Current Password</Text>
                <View style={styles.inputBox}>
                  <TextInput
                    value={currentPassword}
                    onChangeText={setCurrentPassword}
                    placeholder="Enter current password"
                    placeholderTextColor="#94A3B8"
                    secureTextEntry
                    style={styles.textInput}
                  />
                </View>

                <Text style={styles.formLabel}>New Password (Min 8 characters)</Text>
                <View style={styles.inputBox}>
                  <TextInput
                    value={newPassword}
                    onChangeText={setNewPassword}
                    placeholder="Enter new strong password"
                    placeholderTextColor="#94A3B8"
                    secureTextEntry
                    style={styles.textInput}
                  />
                </View>

                <Text style={styles.formLabel}>Confirm New Password</Text>
                <View style={styles.inputBox}>
                  <TextInput
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder="Re-enter new password"
                    placeholderTextColor="#94A3B8"
                    secureTextEntry
                    style={styles.textInput}
                  />
                </View>

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={handleSavePassword}
                  style={styles.saveBtn}
                >
                  <Text style={styles.saveBtnText}>Update Password</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Section 4: Devices & Sessions */}
          <Text style={styles.sectionTitle}>Active Device Sessions</Text>
          <View style={styles.card}>
            <View style={styles.deviceRow}>
              <View style={styles.deviceIconCircle}>
                <Icon name="check" size={moderateScale(16)} color="#059669" />
              </View>
              <View style={styles.cardLeft}>
                <Text style={styles.itemTitle}>Current Active Device</Text>
                <Text style={styles.itemSubtitle}>Samsung Galaxy S24 Ultra • Active Now</Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => Alert.alert('Logged Out', 'Successfully logged out from all other devices.')}
              style={styles.logoutAllBtn}
            >
              <Text style={styles.logoutAllBtnText}>Log Out From All Devices</Text>
            </TouchableOpacity>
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
  sectionTitle: {
    fontSize: responsiveFontSize(14.5),
    fontWeight: '800',
    color: '#35101F',
    marginTop: moderateScale(16),
    marginBottom: moderateScale(10),
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(18),
    padding: moderateScale(16),
    borderWidth: 1,
    borderColor: '#F1F5F9',
    marginBottom: moderateScale(8),
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardLeft: {
    flex: 1,
    paddingRight: moderateScale(12),
  },
  itemTitle: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: moderateScale(2),
  },
  itemSubtitle: {
    fontSize: responsiveFontSize(11.5),
    color: '#64748B',
  },
  pinMaskedBadge: {
    backgroundColor: '#FAF5EC',
    borderWidth: 1,
    borderColor: '#EFE7DA',
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(4),
    borderRadius: moderateScale(12),
  },
  pinMaskedText: {
    fontSize: responsiveFontSize(16),
    fontWeight: '900',
    color: '#35101F',
    letterSpacing: 2,
  },
  actionBtnOutline: {
    borderWidth: 1,
    borderColor: '#4A0E25',
    borderRadius: moderateScale(20),
    paddingVertical: moderateScale(8),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: moderateScale(12),
  },
  actionBtnOutlineText: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: '#4A0E25',
  },
  inlineForm: {
    marginTop: moderateScale(14),
    paddingTop: moderateScale(14),
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  formLabel: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: '#334155',
    marginBottom: moderateScale(6),
  },
  inputBox: {
    backgroundColor: '#FAF7F2',
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: '#EFEAE0',
    paddingHorizontal: moderateScale(12),
    height: moderateScale(44),
    justifyContent: 'center',
    marginBottom: moderateScale(10),
  },
  textInput: {
    fontSize: responsiveFontSize(13),
    color: '#1E293B',
    padding: 0,
  },
  saveBtn: {
    backgroundColor: '#4A0E25',
    borderRadius: moderateScale(22),
    height: moderateScale(44),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: moderateScale(6),
  },
  saveBtnText: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: moderateScale(12),
  },
  itemDivider: {
    height: 1,
    backgroundColor: '#F7F2E9',
    marginVertical: moderateScale(12),
  },
  deviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: moderateScale(12),
  },
  deviceIconCircle: {
    width: moderateScale(34),
    height: moderateScale(34),
    borderRadius: moderateScale(17),
    backgroundColor: '#ECFDF5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: moderateScale(12),
  },
  logoutAllBtn: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FEE2E2',
    borderRadius: moderateScale(20),
    paddingVertical: moderateScale(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutAllBtnText: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: '#DC2626',
  },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
    backgroundColor: '#ECFDF5',
    padding: moderateScale(10),
    borderRadius: moderateScale(10),
    marginTop: moderateScale(10),
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  successBannerText: {
    fontSize: responsiveFontSize(11.5),
    color: '#065F46',
    fontWeight: '600',
  },
});
