/**
 * DigitGold - Gold Savings Schemes Models (MVVM - Model Layer)
 */

import type { ImageSourcePropType } from 'react-native';
import { AppImages } from '../../../assets';
import type { SchemeTypeItem } from '../services/schemesApi';

export type { SchemeTypeItem };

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
  rawSchemeType?: SchemeTypeItem;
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

/**
 * Default Active Scheme Types list from GET {{baseUrl}}/scheme-types
 */
export const DEFAULT_SCHEME_TYPES: SchemeTypeItem[] = [
  { id: 6, name: 'kavin' },
  { id: 5, name: 'kavingold' },
  { id: 1, name: 'Monthly Gold Ornaments' },
  { id: 3, name: 'Old Gold Advance' },
  { id: 2, name: 'One-Time Lump-Sum' },
  { id: 4, name: 'Wedding Jewellery Advance' },
];

/**
 * Maps a single SchemeTypeItem from API into a full GoldSavingsPlan model
 */
export function mapSchemeTypeToPlan(
  item: SchemeTypeItem,
  index: number = 0
): GoldSavingsPlan {
  const normName = (item.name || '').toLowerCase().trim();
  const idStr = String(item.id);

  // 1. "kavin" (id: 6)
  if (item.id === 6 || normName === 'kavin') {
    return {
      id: idStr,
      planNumber: index + 1,
      title: item.name,
      primaryBadge: 'Flexi Savings',
      secondaryBadge: '6 Months',
      tenureOrType: '6 Months',
      minInvestment: '₹2,500 / mo',
      image: AppImages.onboarding3,
      badgeStyle: 'vip',
      savingsSubtitle: 'Save ₹15,000 in 6 months',
      description:
        'Tailored gold accumulation plan with flexible monthly contributions and instant liquidity.',
      duration: '6 Months',
      monthlySavings: '₹2,500',
      monthlyAmount: 2500,
      totalValue: '₹15,000',
      highlights: [
        'Daily gold rate locking protection',
        'Instant liquidity with bank transfer',
        'Doorstep delivery of hallmarked 24K gold',
      ],
      heroBannerText: 'Smart wealth creation with Kavin scheme!',
      popularTag: 'Popular',
      rawSchemeType: item,
    };
  }

  // 2. "kavingold" (id: 5)
  if (item.id === 5 || normName === 'kavingold') {
    return {
      id: idStr,
      planNumber: index + 1,
      title: item.name,
      primaryBadge: 'Special Edition',
      secondaryBadge: '11 Months',
      tenureOrType: '11 Months',
      minInvestment: '₹5,000 / mo',
      image: AppImages.onboarding2,
      badgeStyle: 'popular',
      savingsSubtitle: 'Save ₹55,000 with bonus month',
      description:
        'Exclusive Kavin Gold savings scheme with guaranteed purity and bonus maturity benefits.',
      duration: '11 Months',
      monthlySavings: '₹5,000',
      monthlyAmount: 5000,
      totalValue: '₹55,000',
      highlights: [
        '100% 24K hallmarked digital gold',
        '1 free installment bonus on completion',
        'Zero making charges on gold coins',
      ],
      heroBannerText: 'Exclusive Kavin Gold savings portfolio!',
      popularTag: 'Trending',
      rawSchemeType: item,
    };
  }

  // 3. "Monthly Gold Ornaments" (id: 1)
  if (
    item.id === 1 ||
    normName.includes('ornament') ||
    (normName.includes('monthly') && !normName.includes('sip'))
  ) {
    return {
      id: idStr,
      planNumber: index + 1,
      title: item.name,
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
      rawSchemeType: item,
    };
  }

  // 4. "Old Gold Advance" (id: 3)
  if (item.id === 3 || normName.includes('old gold')) {
    return {
      id: idStr,
      planNumber: index + 1,
      title: item.name,
      primaryBadge: 'Exchange & Save',
      secondaryBadge: 'Zero Deduction',
      tenureOrType: '≥ 8 g',
      minInvestment: 'physical exchange eligibility',
      image: AppImages.onboarding2,
      badgeStyle: 'exchange',
      savingsSubtitle: '100% Value for Your Old Gold',
      description:
        'Exchange old gold jewellery for new certified 916/999 gold ornaments with 0% melt loss.',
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
      rawSchemeType: item,
    };
  }

  // 5. "One-Time Lump-Sum" (id: 2)
  if (
    item.id === 2 ||
    normName.includes('one-time') ||
    normName.includes('lump')
  ) {
    return {
      id: idStr,
      planNumber: index + 1,
      title: item.name,
      primaryBadge: 'One-Time',
      secondaryBadge: 'Instant Gold Lock',
      tenureOrType: '₹25,000',
      minInvestment: 'minimum investment',
      image: AppImages.onboarding3,
      badgeStyle: 'oneTime',
      savingsSubtitle: 'Lock 24K Gold at Today’s Live Rate',
      description:
        'Protect your wealth with zero lock-in and instant gold credit.',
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
      rawSchemeType: item,
    };
  }

  // 6. "Wedding Jewellery Advance" (id: 4)
  if (item.id === 4 || normName.includes('wedding')) {
    return {
      id: idStr,
      planNumber: index + 1,
      title: item.name,
      primaryBadge: 'High Value VIP',
      secondaryBadge: 'Concierge',
      tenureOrType: '₹25 Lakh',
      minInvestment: 'or 250 g accumulated',
      image: AppImages.onboarding1,
      badgeStyle: 'vip',
      savingsSubtitle: 'Save for your dream wedding trousseau',
      description:
        'Dedicated personal jewellery consultant and insured home delivery.',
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
      rawSchemeType: item,
    };
  }

  // 7. General Dynamic Fallback for Any Backend Scheme Type
  const fallbackImages = [
    AppImages.onboarding1,
    AppImages.onboarding2,
    AppImages.onboarding3,
  ];
  const fallbackBadges: Array<GoldSavingsPlan['badgeStyle']> = [
    'popular',
    'vip',
    'oneTime',
    'exchange',
  ];
  const amounts = [1000, 2500, 5000, 10000];
  const amount = amounts[index % amounts.length];
  const durationMonths = 12;

  return {
    id: idStr,
    planNumber: index + 1,
    title: item.name,
    primaryBadge: 'Gold Scheme',
    secondaryBadge: `${durationMonths} Months`,
    tenureOrType: `${durationMonths} Months`,
    minInvestment: `₹${amount.toLocaleString('en-IN')} / mo`,
    image: fallbackImages[index % fallbackImages.length],
    badgeStyle: fallbackBadges[index % fallbackBadges.length],
    savingsSubtitle: `Save ₹${(amount * durationMonths).toLocaleString('en-IN')} in ${durationMonths} months`,
    description: `A flexible savings plan for ${item.name} with guaranteed 24K pure digital gold allocation.`,
    duration: `${durationMonths} Months`,
    monthlySavings: `₹${amount.toLocaleString('en-IN')}`,
    monthlyAmount: amount,
    totalValue: `₹${(amount * durationMonths).toLocaleString('en-IN')}`,
    highlights: [
      'Guaranteed 24K 99.9% pure gold',
      'Flexible monthly payments',
      'Track live bullion rate anytime',
    ],
    heroBannerText: `Achieve your dreams with ${item.name}!`,
    popularTag: 'Popular',
    rawSchemeType: item,
  };
}

/**
 * Maps an array of SchemeTypeItem to GoldSavingsPlan[]
 */
export function mapSchemeTypesToPlans(
  items: SchemeTypeItem[]
): GoldSavingsPlan[] {
  if (!items || !Array.isArray(items)) {
    return [];
  }
  return items.map((item, idx) => mapSchemeTypeToPlan(item, idx));
}

export const MOCK_ACTIVE_PLANS: ActivePlan[] = [
  {
    id: 'active-1',
    planId: '1',
    title: 'Monthly Gold Ornaments',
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

export const SAVINGS_SCHEMES_LIST: GoldSavingsPlan[] =
  mapSchemeTypesToPlans(DEFAULT_SCHEME_TYPES);

export const SCHEMES_LIVE_RATE = 7240;
export const SCHEMES_RATE_CHANGE = '+0.64%';
