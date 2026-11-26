/**
 * DigitGold - Gold SIP Feature Models (MVVM - Model Layer)
 */

export type SipFrequency = 'monthly' | 'quarterly' | 'yearly';

export interface SipProjectionResult {
  grams: string;
  formattedRupees: string;
}

export const SIP_PRESETS = [500, 1000, 2500, 5000];

export const SIP_CYCLE_DATES = [
  '5th of every month',
  '10th of every month',
  '15th of every month',
  '25th of every month',
];

export const SIP_GOLD_RATE = 7485;

/**
 * Calculates 12-month accumulated weight and estimated value with 8% compound yield
 */
export function calculateSipProjection(
  monthlyAmount: number,
  frequency: SipFrequency = 'monthly',
  ratePerGram: number = SIP_GOLD_RATE
): SipProjectionResult {
  if (!monthlyAmount || monthlyAmount <= 0) {
    return { grams: '0.00 grams', formattedRupees: '₹0' };
  }

  let totalAnnualContribution = monthlyAmount * 12;
  if (frequency === 'quarterly') {
    totalAnnualContribution = monthlyAmount * 4;
  } else if (frequency === 'yearly') {
    totalAnnualContribution = monthlyAmount;
  }

  const rawGrams = totalAnnualContribution / ratePerGram;
  const estimatedFutureValue = Math.round(totalAnnualContribution * 1.135); // 13.5% historic yield

  return {
    grams: `~${rawGrams.toFixed(2)} grams`,
    formattedRupees: `₹${estimatedFutureValue.toLocaleString('en-IN')}`,
  };
}
