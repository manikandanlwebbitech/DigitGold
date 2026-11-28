/**
 * DigitGold - Edit Profile Screen (Clean Single-Page Line Layout)
 * Single page without tab switching or heavy cards:
 * Features: Name, Email, Mobile, and Address inputs in clean lined styling.
 * Zero drop-shadows and optimized native scrolling.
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
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../assets';
import { Icon } from '../../../components/Icon';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';
import { useEditProfileViewModel } from '../viewmodels/useEditProfileViewModel';
import type { EditProfileScreenProps } from '../../../types/features/profile';

export type { EditProfileScreenProps } from '../../../types/features/profile';

export const EditProfileScreen: React.FC<EditProfileScreenProps> = ({
  onBack,
  onSaveSuccess,
}) => {
  const {
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    address,
    setAddress,
    avatarUri,
    isSaving,
    saveSuccessMessage,
    validationErrors,
    handlePickAvatar,
    handleSave,
  } = useEditProfileViewModel({
    onBack,
    onSaveSuccess,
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
          <Text style={styles.headerTitle}>Edit Profile</Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleSave}
            disabled={isSaving}
            style={styles.saveHeaderBtn}
          >
            <Text style={styles.saveHeaderBtnText}>Save</Text>
          </TouchableOpacity>
        </View>

        {/* Save Success Banner */}
        {saveSuccessMessage ? (
          <View style={styles.successBanner}>
            <Icon name="check" size={moderateScale(14)} color="#059669" />
            <Text style={styles.successBannerText}>{saveSuccessMessage}</Text>
          </View>
        ) : null}

        {/* Single Page Smooth ScrollView */}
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
          {/* Avatar Edit Section */}
          <View style={styles.avatarSection}>
            <View style={styles.avatarOuter}>
              {avatarUri ? (
                <Image source={{ uri: avatarUri }} style={styles.avatarImg} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarInitials}>
                    {name
                      ? name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .slice(0, 2)
                          .toUpperCase()
                      : 'MR'}
                  </Text>
                </View>
              )}
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={handlePickAvatar}
                style={styles.cameraIconBadge}
                accessibilityRole="button"
                accessibilityLabel="Change photo"
              >
                <Icon name="camera" size={moderateScale(13)} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
            <TouchableOpacity activeOpacity={0.7} onPress={handlePickAvatar}>
              <Text style={styles.changePhotoText}>Change Profile Photo</Text>
            </TouchableOpacity>
          </View>

          {/* Clean Line-by-Line Form (No cards, no tab switching) */}
          <View style={styles.formContainer}>
            {/* 1. Name */}
            <View style={styles.fieldWrapper}>
              <Text style={styles.fieldLabel}>Full Name</Text>
              <View style={[styles.inputLineBox, validationErrors.name ? styles.inputLineError : null]}>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Enter full name"
                  placeholderTextColor="#94A3B8"
                  style={styles.textInput}
                />
              </View>
              {validationErrors.name ? (
                <Text style={styles.fieldErrorText}>{validationErrors.name}</Text>
              ) : null}
            </View>

            {/* 2. Email Address */}
            <View style={styles.fieldWrapper}>
              <Text style={styles.fieldLabel}>Email Address</Text>
              <View style={[styles.inputLineBox, validationErrors.email ? styles.inputLineError : null]}>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="e.g. name@example.com"
                  placeholderTextColor="#94A3B8"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.textInput}
                />
              </View>
              {validationErrors.email ? (
                <Text style={styles.fieldErrorText}>{validationErrors.email}</Text>
              ) : null}
            </View>

            {/* 3. Mobile Number */}
            <View style={styles.fieldWrapper}>
              <Text style={styles.fieldLabel}>Mobile Number</Text>
              <View style={[styles.inputLineBox, styles.mobileInputRow]}>
                <TextInput
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="+91 Mobile number"
                  placeholderTextColor="#94A3B8"
                  keyboardType="phone-pad"
                  style={styles.textInput}
                />
                <View style={styles.verifiedTag}>
                  <Icon name="check" size={moderateScale(10)} color="#059669" />
                  <Text style={styles.verifiedTagText}>Verified</Text>
                </View>
              </View>
              {validationErrors.phone ? (
                <Text style={styles.fieldErrorText}>{validationErrors.phone}</Text>
              ) : null}
            </View>

            {/* 4. Address */}
            <View style={styles.fieldWrapper}>
              <Text style={styles.fieldLabel}>Delivery / Residential Address</Text>
              <View style={[styles.inputLineBox, styles.addressInputBox, validationErrors.address ? styles.inputLineError : null]}>
                <TextInput
                  value={address}
                  onChangeText={setAddress}
                  placeholder="Enter street, area, city and pincode"
                  placeholderTextColor="#94A3B8"
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                  style={[styles.textInput, styles.addressTextInput]}
                />
              </View>
              {validationErrors.address ? (
                <Text style={styles.fieldErrorText}>{validationErrors.address}</Text>
              ) : null}
            </View>

            {/* Flat Luxury Save Button (No drop shadow) */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleSave}
              disabled={isSaving}
              style={styles.saveCtaBtn}
              accessibilityRole="button"
              accessibilityLabel="Save profile changes"
            >
              {isSaving ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={styles.saveCtaBtnText}>Save Profile Changes</Text>
              )}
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
  saveHeaderBtn: {
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(6),
    borderRadius: moderateScale(14),
    backgroundColor: '#4A0E25',
  },
  saveHeaderBtnText: {
    fontSize: responsiveFontSize(13),
    fontWeight: '700',
    color: '#FFFFFF',
  },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
    backgroundColor: '#ECFDF5',
    marginHorizontal: moderateScale(16),
    marginBottom: moderateScale(8),
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  successBannerText: {
    fontSize: responsiveFontSize(12.5),
    fontWeight: '700',
    color: '#065F46',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: moderateScale(20),
    paddingBottom: moderateScale(100),
  },
  avatarSection: {
    alignItems: 'center',
    paddingVertical: moderateScale(16),
    marginBottom: moderateScale(8),
  },
  avatarOuter: {
    position: 'relative',
    width: moderateScale(86),
    height: moderateScale(86),
    borderRadius: moderateScale(43),
    borderWidth: 2,
    borderColor: '#D4AF37',
    padding: moderateScale(3),
    backgroundColor: '#FAF5EC',
    marginBottom: moderateScale(8),
  },
  avatarImg: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(40),
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(40),
    backgroundColor: '#35101F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontSize: responsiveFontSize(24),
    fontWeight: '800',
    color: '#E5B842',
  },
  cameraIconBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: moderateScale(26),
    height: moderateScale(26),
    borderRadius: moderateScale(13),
    backgroundColor: '#2A0818',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  changePhotoText: {
    fontSize: responsiveFontSize(12.5),
    fontWeight: '700',
    color: '#9A6A12',
  },
  formContainer: {
    paddingTop: moderateScale(4),
  },
  fieldWrapper: {
    marginBottom: moderateScale(18),
  },
  fieldLabel: {
    fontSize: responsiveFontSize(13),
    fontWeight: '700',
    color: '#334155',
    marginBottom: moderateScale(7),
  },
  inputLineBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2D9CC',
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(14),
    height: moderateScale(48),
    justifyContent: 'center',
  },
  inputLineError: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  mobileInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addressInputBox: {
    height: moderateScale(90),
    paddingVertical: moderateScale(10),
  },
  textInput: {
    flex: 1,
    fontSize: responsiveFontSize(14),
    fontWeight: '600',
    color: '#1E293B',
    paddingVertical: 0,
  },
  addressTextInput: {
    lineHeight: 20,
  },
  verifiedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(3),
    backgroundColor: '#ECFDF5',
    paddingHorizontal: moderateScale(8),
    paddingVertical: moderateScale(4),
    borderRadius: moderateScale(8),
    borderWidth: 0.5,
    borderColor: '#A7F3D0',
  },
  verifiedTagText: {
    fontSize: responsiveFontSize(10.5),
    fontWeight: '700',
    color: '#059669',
  },
  fieldErrorText: {
    fontSize: responsiveFontSize(11),
    color: '#EF4444',
    marginTop: moderateScale(4),
    fontWeight: '600',
  },
  saveCtaBtn: {
    backgroundColor: '#4A0E25',
    paddingVertical: moderateScale(14),
    borderRadius: moderateScale(14),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: moderateScale(10),
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.4)',
  },
  saveCtaBtnText: {
    fontSize: responsiveFontSize(14.5),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
});
