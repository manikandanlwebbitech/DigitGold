/**
 * DigitGold - Home Feature Types
 */

import type { IconName } from '../components';

export interface ActiveGoalPreviewProps {
  title?: string;
  currentGrams?: number;
  targetGrams?: number;
  percentage?: number;
  onPress?: () => void;
}

export interface GoldBalanceCardProps {
  grams?: number;
  inrValue?: number;
  growthPercentage?: string;
  showChart?: boolean;
}

export interface ActionItemConfig {
  id: string;
  label: string;
  icon: IconName;
  onPress: () => void;
}

export interface QuickActionGridProps {
  onBuyGoldPress: () => void;
  onGoldSipPress: () => void;
  onGoalsPress: () => void;
  onFamilyPress: () => void;
}

export interface HomeScreenProps {
  onNavigate?: (screenName: string) => void;
}
