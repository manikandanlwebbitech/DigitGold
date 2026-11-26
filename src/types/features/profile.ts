/**
 * DigitGold - Profile Feature Types
 */

import type { IconName } from '../components';

export interface ProfileSettingsScreenProps {
  onBack: () => void;
  onNavigateToScreen?: (screen: string) => void;
  onLogout?: () => void;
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
