/**
 * DigitGold - Buy Gold Feature Models (MVVM - Model Layer)
 */

export type BuyGoldMode = 'quick' | 'custom';

export interface BuyGoldPreset {
  id: string;
  amount: number;
  formattedAmount: string;
  approxGrams: number;
  formattedGrams: string;
  isPopular?: boolean;
}

export const BUY_GOLD_PRESETS: BuyGoldPreset[] = [
  {
    id: '100',
    amount: 100,
    formattedAmount: '₹100',
    approxGrams: 0.01,
    formattedGrams: '0.01 g',
  },
  {
    id: '500',
    amount: 500,
    formattedAmount: '₹500',
    approxGrams: 0.05,
    formattedGrams: '0.05 g',
  },
  {
    id: '1000',
    amount: 1000,
    formattedAmount: '₹1,000',
    approxGrams: 0.10,
    formattedGrams: '0.10 g',
    isPopular: true,
  },
  {
    id: '2000',
    amount: 2000,
    formattedAmount: '₹2,000',
    approxGrams: 0.20,
    formattedGrams: '0.20 g',
  },
];

export const LIVE_RATE_PER_GRAM = 7485.50;

export interface BuyChipOption {
  id: string;
  amount: number;
  label: string;
  grams: number;
}

export const RUPEE_CHIP_OPTIONS: BuyChipOption[] = [
  { id: '1000', amount: 1000, label: '₹1,000', grams: 0.1297 },
  { id: '2500', amount: 2500, label: '₹2,500', grams: 0.3243 },
  { id: '5000', amount: 5000, label: '₹5,000', grams: 0.6485 },
  { id: '10000', amount: 10000, label: '₹10,000', grams: 1.2971 },
];

export const GRAM_CHIP_OPTIONS: BuyChipOption[] = [
  { id: '0.25', amount: 0.25, label: '0.25 g', grams: 0.25 },
  { id: '0.5', amount: 0.5, label: '0.5 g', grams: 0.5 },
  { id: '1', amount: 1, label: '1 g', grams: 1.0 },
  { id: '2', amount: 2, label: '2 g', grams: 2.0 },
];

export function calculatePaymentBreakdown(
  totalPayable: number,
  rate: number = LIVE_RATE_PER_GRAM
) {
  if (!totalPayable || isNaN(totalPayable) || totalPayable <= 0) {
    return {
      goldValue: 0,
      gst: 0,
      total: 0,
      grams: '0.0000',
    };
  }
  // Formula: Total Payable = Gold Value + 3% GST
  // Gold Value = Total Payable / 1.03
  const goldValue = Math.round((totalPayable / 1.03) * 100) / 100;
  const gst = Math.round((totalPayable - goldValue) * 100) / 100;
  const grams = (goldValue / rate).toFixed(4);

  return {
    goldValue,
    gst,
    total: totalPayable,
    grams,
  };
}

export function calculateBreakdownFromGrams(
  grams: number,
  rate: number = LIVE_RATE_PER_GRAM
) {
  if (!grams || isNaN(grams) || grams <= 0) {
    return {
      goldValue: 0,
      gst: 0,
      total: 0,
      grams: '0.0000',
    };
  }
  const goldValue = Math.round(grams * rate * 100) / 100;
  const gst = Math.round(goldValue * 0.03 * 100) / 100;
  const total = Math.round((goldValue + gst) * 100) / 100;

  return {
    goldValue,
    gst,
    total,
    grams: grams.toFixed(4),
  };
}

export function calculateGramsFromAmount(
  amount: number,
  rate: number = LIVE_RATE_PER_GRAM
): string {
  if (!amount || isNaN(amount) || amount <= 0) return '0.0000';
  return (amount / rate).toFixed(4);
}

export function calculateAmountFromGrams(
  grams: number,
  rate: number = LIVE_RATE_PER_GRAM
): number {
  if (!grams || isNaN(grams) || grams <= 0) return 0;
  return Math.round(grams * rate);
}
