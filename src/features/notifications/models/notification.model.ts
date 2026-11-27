/**
 * DigitGold - Notification Models & Types
 */

export type NotificationFilter = 'all' | 'unread' | 'read';

export type NotificationCategory = 'rate' | 'scheme' | 'kyc' | 'transaction' | 'offer';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  category: NotificationCategory;
  actionRoute?: string;
}

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Gold Rate Alert: 24K at ₹8,920/g',
    message: 'Gold rate reached today’s peak. Accumulate or lock your rate with DigitGold Instant Buy.',
    timestamp: '10 mins ago',
    read: false,
    category: 'rate',
  },
  {
    id: 'notif-2',
    title: 'Monthly Gold Scheme: Installment Due',
    message: 'Your Monthly Gold Ornaments plan installment #3 is due in 2 days. Auto-debit will execute on 1st.',
    timestamp: '2 hours ago',
    read: false,
    category: 'scheme',
  },
  {
    id: 'notif-3',
    title: 'KYC Verification Approved',
    message: 'Your PAN card and face verification have been approved. Your 24K pure digital gold vault is active.',
    timestamp: 'Yesterday',
    read: true,
    category: 'kyc',
  },
  {
    id: 'notif-4',
    title: 'Gold SIP Auto-Debit Successful',
    message: '₹3,000 auto-debited successfully. 0.3363g of 24K 999 gold added to your secure insured vault.',
    timestamp: '3 days ago',
    read: true,
    category: 'transaction',
  },
  {
    id: 'notif-5',
    title: 'Akshaya Tritiya Bonus: 1% Extra Gold',
    message: 'Special festive benefit! Accumulate 5g or more to receive 1% complimentary gold directly in vault.',
    timestamp: '5 days ago',
    read: true,
    category: 'offer',
  },
];
