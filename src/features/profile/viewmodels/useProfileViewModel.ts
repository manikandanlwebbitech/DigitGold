/**
 * DigitGold - Profile ViewModel
 * Coordinates user profile state, stats calculation, and menu navigation actions
 */

import { useCallback, useState } from 'react';
import { useSafeAppDispatch, useSafeAppSelector } from '../../../app/store';
import { ProfileData, INITIAL_USER_PROFILE } from '../models/profile.model';

export interface UseProfileViewModelProps {
  onBack?: () => void;
  onNavigateToScreen?: (screen: string) => void;
  onLogout?: () => void;
}

export function useProfileViewModel({
  onBack,
  onNavigateToScreen,
  onLogout,
}: UseProfileViewModelProps = {}) {
  const dispatch = useSafeAppDispatch();
  const reduxProfile = useSafeAppSelector((state) => state.profile?.profile, null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Profile data from Redux or initial default fallback
  const profile: ProfileData = reduxProfile || INITIAL_USER_PROFILE;

  const handleEditProfile = useCallback(() => {
    onNavigateToScreen?.('EditProfile');
  }, [onNavigateToScreen]);

  const handleKycVerification = useCallback(() => {
    onNavigateToScreen?.('KycVerification');
  }, [onNavigateToScreen]);

  const handleNotificationSettings = useCallback(() => {
    onNavigateToScreen?.('Notifications');
  }, [onNavigateToScreen]);

  const handleBankAccounts = useCallback(() => {
    // Linked bank account / auto debit settings
  }, []);

  const handleHelpSupport = useCallback(() => {
    onNavigateToScreen?.('HelpSupport');
  }, [onNavigateToScreen]);

  const handleAbout = useCallback(() => {
    onNavigateToScreen?.('AboutDigitGold');
  }, [onNavigateToScreen]);

  const handleSecurity = useCallback(() => {
    onNavigateToScreen?.('Security');
  }, [onNavigateToScreen]);

  const requestLogout = useCallback(() => {
    setShowLogoutModal(true);
  }, []);

  const confirmLogout = useCallback(() => {
    setShowLogoutModal(false);
    onLogout?.();
  }, [onLogout]);

  const cancelLogout = useCallback(() => {
    setShowLogoutModal(false);
  }, []);

  return {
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
  };
}
