import type { SipFrequency } from '../../features/sip/models/goldSip.model';

export type { SipFrequency } from '../../features/sip/models/goldSip.model';

export interface GoldSipScreenProps {
  onBack?: () => void;
  onStartSip?: (details?: {
    amount: number;
    frequency: SipFrequency;
    cycleDate: string;
  }) => void;
}
