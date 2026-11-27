/**
 * DigitGold - Profile Feature Types
 */

import type { IconName } from '../components';

export interface ProfileSettingsScreenProps {
  onBack?: () => void;
  onNavigateToScreen?: (screen: string) => void;
  onLogout?: () => void;
}

export interface ProfileScreenProps extends ProfileSettingsScreenProps {}
export interface EditProfileScreenProps {
  onBack?: () => void;
  onSaveSuccess?: () => void;
}
export interface KycVerificationScreenProps {
  onBack?: () => void;
  onVerificationComplete?: () => void;
}
export interface AboutDigitGoldScreenProps { onBack?: () => void }
export interface HelpSupportScreenProps { onBack?: () => void }
export interface SecurityScreenProps { onBack?: () => void }
export interface ProfileCompletionCardProps {
  onPressAction?: () => void;
  personalComplete?: boolean;
  kycComplete?: boolean;
  bankAccountComplete?: boolean;
  onPressStep?: (step: 'personal' | 'kyc' | 'bank') => void;
}
export interface ProfileFaqItem {
  id: string;
  category: 'all' | 'buying' | 'schemes' | 'vault' | 'kyc';
  question: string;
  answer: string;
}

export interface SettingRowProps {
  icon: IconName;
  title: string;
  subtitle?: string;
  badge?: string;
  badgeColor?: 'success' | 'gold' | 'default';
  isSwitch?: boolean;
  switchValue?: boolean;
  onToggleSwitch?: (val: boolean) => void;
  onPress?: () => void;
  showDivider?: boolean;
  isDestructive?: boolean;
  showChevron?: boolean;
}
