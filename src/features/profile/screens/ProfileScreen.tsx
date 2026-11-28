/**
 * DigitGold - Profile Screen (MVVM - View Layer)
 * Pixel-accurate implementation matching reference UI:
 * - Luxury Header: Back arrow + "My Profile"
 * - Profile Hero Card: Monogram 'MR', Camera badge, User Name + Mint status dot, Gold Club Member badge
 * - 3-Column Stats Bar: ACTIVE PLANS (2 Plans), ACCUMULATED (24.50 g), VAULT (100% Insured)
 * - Profile Completion Card: Personal, KYC, and Bank Account progress steps
 * - Menu List: Edit Profile, KYC Verification (with Verified badge), Notification, Bank Account, Help & Support, About DigitGold, Security, Logout
 * - Imperial Burgundy & Champagne Gold theme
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
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../assets';
import { Icon } from '../../../components/Icon';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';
import { useProfileViewModel } from '../viewmodels/useProfileViewModel';
import {
  ProfileHeroCard,
  ProfileStatsBar,
  ProfileCompletionCard,
  ProfileMenuItem,
} from '../components';
import type { ProfileScreenProps } from '../../../types/features/profile';

export type { ProfileScreenProps } from '../../../types/features/profile';

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  onBack,
  onNavigateToScreen,
  onLogout,
}) => {
  const {
    profile,
    showLogoutModal,
    handleEditProfile,
    handleKycVerification,
    handleNotificationSettings,
    handleBankAccounts,
    handleHelpSupport,
    handleAbout,
    handleSecurity,
    requestLogout,
    confirmLogout,
    cancelLogout,
  } = useProfileViewModel({
    onBack,
    onNavigateToScreen,
    onLogout,
  });

  return (
    <View style={styles.rootContainer}>
      {/* Background silk ribbon image covering whole screen */}
      <Image
        source={backgroundImage}
        style={styles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="dark-content" />

        {/* Top Header: Back Arrow + 'My Profile' */}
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
          <Text style={styles.headerTitle}>My Profile</Text>
          <View style={styles.headerPlaceholder} />
        </View>

        {/* Scrollable Content */}
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled={true}
          scrollEventThrottle={16}
          canCancelContentTouches={true}
          bounces={true}
          overScrollMode="always"
        >
          {/* 1. Profile Hero Card (Monogram 'MR', Camera badge, Name, Gold Club Member) */}
          <ProfileHeroCard
            name={profile.name}
            phone={profile.phone}
            email={profile.email}
            initials={profile.initials}
            membershipTier={profile.membershipTier}
            avatarUri={profile.avatarUri}
            onCameraPress={handleEditProfile}
          />

          {/* 2. Horizontal Stats Bar (ACTIVE PLANS: 2 Plans, ACCUMULATED: 24.50 g, VAULT: 100% Insured) */}
          <ProfileStatsBar
            activePlans={profile.activePlans}
            accumulatedGrams={profile.accumulatedGrams}
            vaultInsured={profile.vaultInsured}
          />

          {/* 3. White Rounded Card with Structured Menu Items */}
          <View style={styles.menuCard}>
            {/* 3-Step Profile Completion Tracker Card */}
            <ProfileCompletionCard
              personalComplete={Boolean(profile.name?.trim() && profile.email?.trim() && profile.phone?.trim())}
              kycComplete={profile.kyc.status === 'Verified'}
              bankAccountComplete={Boolean(profile.bankAccountLinked)}
              onPressAction={handleKycVerification}
              onPressStep={(step) => {
                if (step === 'personal') handleEditProfile();
                else if (step === 'kyc') handleKycVerification();
                else if (step === 'bank') handleBankAccounts();
              }}
            />

            {/* Edit Profile */}
            <ProfileMenuItem
              icon="user"
              title="Edit Profile"
              subtitle="Personal details, contact, delivery address"
              onPress={handleEditProfile}
            />

            <View style={styles.itemDivider} />

            {/* KYC Verification */}
            <ProfileMenuItem
              icon="document"
              title="KYC Verification"
              subtitle="ID, PAN card & BIS compliance status"
              badge={profile.kyc.status === 'Verified' ? 'Verified' : 'Pending'}
              badgeType={profile.kyc.status === 'Verified' ? 'verified' : 'pending'}
              onPress={handleKycVerification}
            />

            <View style={styles.itemDivider} />

            {/* Notification */}
            <ProfileMenuItem
              icon="bell"
              title="Notification"
              subtitle="Alerts, gold rate updates & scheme reminders"
              onPress={handleNotificationSettings}
            />

            <View style={styles.itemDivider} />

            {/* Bank Account - Auto Debit */}
            <ProfileMenuItem
              icon="creditCard"
              title="Bank Account - Auto Debit"
              subtitle="Linked bank account, EMI auto-debit settings"
              onPress={handleBankAccounts}
            />

            <View style={styles.itemDivider} />

            {/* Help & Support */}
            <ProfileMenuItem
              icon="help"
              title="Help & Support"
              subtitle="FAQs, live chat, customer care"
              onPress={handleHelpSupport}
            />

            <View style={styles.itemDivider} />

            {/* About DigitGold */}
            <ProfileMenuItem
              icon="info"
              title="About DigitGold"
              subtitle="Company info, terms, BIS certifications"
              onPress={handleAbout}
            />

            <View style={styles.itemDivider} />

            {/* Security */}
            <ProfileMenuItem
              icon="lock"
              title="Security"
              subtitle="PIN, biometrics, password"
              onPress={handleSecurity}
            />

            <View style={styles.itemDivider} />

            {/* Logout */}
            <ProfileMenuItem
              icon="logout"
              title="Logout"
              subtitle="Sign out of your DigitGold account"
              isDestructive
              onPress={requestLogout}
            />
          </View>
        </ScrollView>
      </SafeAreaView>

      {/* Logout Confirmation Modal */}
      <Modal
        visible={showLogoutModal}
        transparent
        animationType="fade"
        onRequestClose={cancelLogout}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.modalIconWrap}>
              <Icon name="logout" size={moderateScale(24)} color="#DC2626" />
            </View>
            <Text style={styles.modalTitle}>Log Out</Text>
            <Text style={styles.modalMessage}>
              Are you sure you want to log out of your DigitGold account?
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={cancelLogout}
                style={styles.cancelBtn}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={confirmLogout}
                style={styles.confirmLogoutBtn}
              >
                <Text style={styles.confirmLogoutText}>Log Out</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

// Also export as ProfileSettingsScreen for backwards compatibility
export const ProfileSettingsScreen = ProfileScreen;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    position: 'relative',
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
    letterSpacing: -0.3,
  },
  headerPlaceholder: {
    width: moderateScale(36),
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(6),
    paddingBottom: moderateScale(120),
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(20),
    paddingVertical: moderateScale(6),
    paddingHorizontal: moderateScale(4),
    borderWidth: 1,
    borderColor: 'rgba(230, 220, 200, 0.6)',
    marginBottom: moderateScale(20),
  },
  itemDivider: {
    height: 1,
    backgroundColor: '#F7F2E9',
    marginHorizontal: moderateScale(12),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(24),
  },
  modalBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(20),
    padding: moderateScale(22),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFEAE2',
  },
  modalIconWrap: {
    width: moderateScale(48),
    height: moderateScale(48),
    borderRadius: moderateScale(24),
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(12),
  },
  modalTitle: {
    fontSize: responsiveFontSize(18),
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: moderateScale(6),
  },
  modalMessage: {
    fontSize: responsiveFontSize(13),
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: moderateScale(18),
  },
  modalActions: {
    flexDirection: 'row',
    gap: moderateScale(10),
    width: '100%',
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: moderateScale(12),
    borderRadius: moderateScale(12),
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
  },
  cancelBtnText: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '700',
    color: '#475569',
  },
  confirmLogoutBtn: {
    flex: 1,
    paddingVertical: moderateScale(12),
    borderRadius: moderateScale(12),
    backgroundColor: '#DC2626',
    alignItems: 'center',
  },
  confirmLogoutText: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
