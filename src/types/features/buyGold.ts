export interface BuyGoldScreenProps {
  onBack?: () => void;
  onViewRates?: () => void;
  onProceedToPay?: (details?: {
    amount: number;
    grams: number;
    goldValue?: number;
    gst?: number;
  }) => void;
}

import type { PaymentDetails } from '../../navigation/types';
export interface InvoicePaymentScreenProps {
  onBack?: () => void;
  onPaySuccess?: () => void;
  orderDetails?: PaymentDetails;
}
