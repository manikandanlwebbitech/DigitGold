import type { GoldSavingsPlan } from '../features/schemes/models/schemes.model';
import type { TabKey } from '../shared/types/common.types';

export type ScreenName =
  | 'Flash'
  | 'Onboarding'
  | 'Onbonding'
  | 'Welcome'
  | 'Register'
  | 'Login'
  | 'OtpVerification'
  | 'Home'
  | 'BuyGold'
  | 'PaymentInvoice'
  | 'InvoicePayment'
  | 'GoldSip'
  | 'GoldSavingsSchemes'
  | 'PlanDetails'
  | 'MyGoals'
  | 'AddGoal'
  | 'WeddingPlanDetail'
  | 'FestivalPlans'
  | 'FamilyGroup'
  | 'MemberContributions'
  | 'GoldHistory'
  | 'Rates'
  | 'ProfileSettings'
  | 'EditProfile'
  | 'KycVerification'
  | 'Notifications'
  | 'HelpSupport'
  | 'Security'
  | 'AboutDigitGold';

export type { TabKey };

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
