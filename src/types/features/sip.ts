export type SipFrequency = 'Daily' | 'Weekly' | 'Monthly';

export interface GoldSipScreenProps {
  onBack: () => void;
  onStartSip?: (frequency: SipFrequency, amount: number) => void;
}
