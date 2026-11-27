import { formatINR } from './currency.utils';

export function formatGrams(grams: number, decimals = 4): string {
  return grams.toFixed(decimals) + ' g';
}

export function formatChange(current: number, previous: number): {
  amount: string;
  percent: string;
  direction: 'up' | 'down' | 'same';
} {
  const difference = current - previous;
  const percent = previous === 0 ? 0 : (difference / previous) * 100;
  const sign = difference > 0 ? '+' : difference < 0 ? '-' : '';
  return {
    amount: sign + formatINR(Math.abs(difference)),
    percent: `${sign}${percent.toFixed(2)}%`,
    direction: difference > 0 ? 'up' : difference < 0 ? 'down' : 'same',
  };
}

export { formatINR } from './currency.utils';
export { formatDate, formatIST, getTodayISTDate } from './date.utils';
