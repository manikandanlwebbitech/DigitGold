/**
 * DigitGold - History Feature Types
 */

import type { IconName } from '../components';

export interface Transaction {
  id: string;
  type: 'buy' | 'sip' | 'bonus';
  title: string;
  date: string;
  grams: string;
  amount: string;
  icon: IconName;
}

export interface GoldHistoryScreenProps {
  onBack: () => void;
  onSelectTransaction?: (txId: string) => void;
}
