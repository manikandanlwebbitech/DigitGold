/**
 * DigitGold - Home Feature Models (MVVM - Model Layer)
 * Defines entities, DTOs, and initial state for Home Dashboard
 */

import type { ImageSourcePropType } from 'react-native';
import type { IconName } from '../../../types/components';
import { AppImages } from '../../../assets';

export interface LiveGoldRate {
  rate: number;
  formattedRate: string;
  purity: string;
  lastUpdated: string;
  source: string;
}

export interface GoldPortfolio {
  totalValue: number;
  formattedTotalValue: string;
  totalGrams: number;
  formattedGrams: string;
  avgPricePerGram: number;
  formattedAvgPrice: string;
  yieldThirtyDays: string;
  isInsured: boolean;
}

export interface ActiveSchemeSummary {
  id: string;
  title: string;
  progressPercent: number;
  currentAmount: number;
  targetAmount: number;
  dueDate: string;
  image: ImageSourcePropType;
}

export interface QuickActionItem {
  id: string;
  title: string;
  subtitle: string;
  icon: IconName;
  route: string;
  iconBgColor?: string;
  iconColor?: string;
}

export interface HomeDashboardData {
  userName: string;
  greeting: string;
  liveRate: LiveGoldRate;
  portfolio: GoldPortfolio;
  activeScheme: ActiveSchemeSummary;
  quickActions: QuickActionItem[];
}

export const INITIAL_HOME_DASHBOARD_DATA: HomeDashboardData = {
  userName: 'Manikandan',
  greeting: 'Good Morning!',
  liveRate: {
    rate: 7485.50,
    formattedRate: '₹7,485.50',
    purity: '24K 99.9% Pure Gold Rate / g',
    lastUpdated: 'Checking latest rate',
    source: 'IBJA benchmark',
  },
  portfolio: {
    totalValue: 125000,
    formattedTotalValue: '₹1,25,000',
    totalGrams: 12.450,
    formattedGrams: '12.450 g',
    avgPricePerGram: 10040,
    formattedAvgPrice: '₹10,040/g avg',
    yieldThirtyDays: '+14.6%',
    isInsured: true,
  },
  activeScheme: {
    id: 'scheme-1',
    title: 'Plan 1 - Gold Ornaments',
    progressPercent: 65,
    currentAmount: 6500,
    targetAmount: 10000,
    dueDate: '12 Dec 2026',
    image: AppImages.onboarding1,
  },
  quickActions: [
    {
      id: 'buy-gold',
      title: 'Buy Gold',
      subtitle: 'Instant 24K',
      icon: 'coin',
      route: 'BuyGold',
    },
    {
      id: 'my-schemes',
      title: 'My Schemes',
      subtitle: '1 Active',
      icon: 'shield',
      route: 'GoldSavingsSchemes',
    },
    {
      id: 'gold-sip',
      title: 'Gold SIP',
      subtitle: 'Monthly SIP',
      icon: 'repeat',
      route: 'GoldSip',
    },
  ],
};
