export interface BuyGoldScreenProps {
  onBack: () => void;
  onProceedToPay?: (amountInr: number, grams: number) => void;
}
