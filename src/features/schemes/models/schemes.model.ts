/**
 * DigitGold - Gold Savings Schemes Models (MVVM - Model Layer)
 */

import type { ImageSourcePropType } from 'react-native';
import { AppImages } from '../../../assets';

export interface GoldSavingsPlan {
  id: string;
  planNumber: number;
  title: string;
  primaryBadge: string;
  secondaryBadge: string;
  tenureOrType: string;
  minInvestment: string;
  image: ImageSourcePropType;
  badgeStyle: 'popular' | 'oneTime' | 'exchange' | 'vip';
  savingsSubtitle?: string;
  description?: string;
  duration?: string;
  monthlySavings?: string;
  monthlyAmount?: number;
  totalValue?: string;
  highlights?: string[];
  heroBannerText?: string;
  popularTag?: string;
}

export interface ActivePlan {
  id: string;
  planId: string;
  title: string;
  status: 'Active' | 'Completed';
  totalValue: string;
  paidValue: string;
  durationMonths: string;
  monthlySavings: string;
  monthlyAmount: number;
  nextDueDate: string;
  progressPercent: number;
  image: ImageSourcePropType;
  installmentsPaid: number;
  totalInstallments: number;
}

export const MOCK_ACTIVE_PLANS: ActivePlan[] = [
  {
    id: 'active-1',
    planId: 'plan-1',
    title: 'Plan 1 - Gold Ornaments',
    status: 'Active',
    totalValue: '₹7,240',
    paidValue: '₹3,620',
    durationMonths: '2 Months',
    monthlySavings: '₹3,620',
    monthlyAmount: 3620,
    nextDueDate: '10 Dec 2026',
    progressPercent: 50,
    image: AppImages.onboarding1,
    installmentsPaid: 1,
    totalInstallments: 2,
  },
];

export const SAVINGS_SCHEMES_LIST: GoldSavingsPlan[] = [
  {
    id: 'plan-1',
    planNumber: 1,
    title: 'Plan 1 - Gold Ornaments',
    primaryBadge: 'Most Popular',
    secondaryBadge: '2 Months',
    tenureOrType: '2 Months',
    minInvestment: '₹3,620 / mo',
    image: AppImages.onboarding1,
    badgeStyle: 'popular',
    savingsSubtitle: 'Save ₹7,240 in 2 months',
    description: 'A simple and smart plan to buy beautiful gold ornaments.',
    duration: '2 Months',
    monthlySavings: '₹3,620',
    monthlyAmount: 3620,
    totalValue: '₹7,240',
    highlights: [
      'Guaranteed gold value',
      'Flexible monthly payments',
      'Track your progress anytime',
    ],
    heroBannerText: 'Perfect for your jewellery dreams!',
    popularTag: 'Popular',
  },
  {
    id: 'plan-2',
    planNumber: 2,
    title: 'Plan 2 - One-Time Lump Sum',
    primaryBadge: 'One-Time',
    secondaryBadge: 'Instant Gold Lock',
    tenureOrType: '₹25,000',
    minInvestment: 'minimum investment',
    image: AppImages.onboarding3,
    badgeStyle: 'oneTime',
    savingsSubtitle: 'Lock 24K Gold at Today’s Live Rate',
    description: 'Protect your wealth with zero lock-in and instant gold credit.',
    duration: '1 Time',
    monthlySavings: '₹25,000',
    monthlyAmount: 25000,
    totalValue: '₹25,000',
    highlights: [
      'Zero making charges guarantee',
      'Instant allocation to IDBI trustee vault',
      'Redeem as coins or jewellery anytime',
    ],
    heroBannerText: 'Instant bullion ownership!',
    popularTag: 'Instant',
  },
  {
    id: 'plan-3',
    planNumber: 3,
    title: 'Plan 3 - Old Gold Advance',
    primaryBadge: 'Exchange & Save',
    secondaryBadge: 'Zero Deduction',
    tenureOrType: '≥ 8 g',
    minInvestment: 'physical exchange eligibility',
    image: AppImages.onboarding2,
    badgeStyle: 'exchange',
    savingsSubtitle: '100% Value for Your Old Gold',
    description: 'Exchange old gold jewellery for new certified 916/999 gold ornaments with 0% melt loss.',
    duration: 'Flexible',
    monthlySavings: 'Old Gold',
    monthlyAmount: 5000,
    totalValue: 'Live Weight',
    highlights: [
      'Accurate XRF karat spectrometer testing',
      'Zero melt deduction on 22K jewellery',
      'Immediate digital credit to your wallet',
    ],
    heroBannerText: 'Upgrade your ancestral gold!',
    popularTag: 'Exchange',
  },
  {
    id: 'plan-4',
    planNumber: 4,
    title: 'Plan 4 - Wedding Jewellery',
    primaryBadge: 'High Value VIP',
    secondaryBadge: 'Concierge',
    tenureOrType: '₹25 Lakh',
    minInvestment: 'or 250 g accumulated',
    image: AppImages.onboarding1,
    badgeStyle: 'vip',
    savingsSubtitle: 'Save for your dream wedding trousseau',
    description: 'Dedicated personal jewellery consultant and insured home delivery.',
    duration: '12 Months',
    monthlySavings: '₹2,00,000',
    monthlyAmount: 200000,
    totalValue: '₹25,00,000',
    highlights: [
      'Personal jewellery stylist consultation',
      'Custom hallmarked bridal design assistance',
      'Zero making charges up to 18%',
    ],
    heroBannerText: 'The royal wedding jewellery bespoke suite',
    popularTag: 'VIP Club',
  },
];

export const SCHEMES_LIVE_RATE = 7240;
export const SCHEMES_RATE_CHANGE = '+0.64%';
