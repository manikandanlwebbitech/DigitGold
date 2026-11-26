/**
 * DigitGold - Central Navigation Types
 */

import type { ScreenName } from '../types/navigation';
import type { TabKey } from '../types/components';
import type { GoldSavingsPlan } from '../features/schemes/models/schemes.model';

export type { ScreenName, TabKey };

export interface PaymentDetails {
  orderRef?: string;
  amount?: number;
  grams?: number;
  goldValue?: number;
  gst?: number;
  purityText?: string;
  planName?: string;
  planType?: 'instant' | 'scheme' | 'sip';
  duration?: string;
  frequency?: string;
  installmentsText?: string;
  totalTargetValue?: string;
}

export interface NavigationProps {
  currentScreen: ScreenName;
  navigateTo: (screen: ScreenName) => void;
  goBack: () => void;
  handleTabPress: (tab: TabKey) => void;
}
