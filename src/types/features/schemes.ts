import type { ActivePlan, GoldSavingsPlan } from '../../features/schemes/models/schemes.model';

export interface GoldSavingsSchemesScreenProps {
  onBack?: () => void;
  onViewRates?: () => void;
  onSelectPlan?: (plan: GoldSavingsPlan) => void;
  onStartScheme?: () => void;
  onActivePlanPay?: (plan: ActivePlan) => void;
}

export interface PlanDetailsScreenProps {
  plan?: GoldSavingsPlan;
  onBack?: () => void;
  onStartPlan?: (plan: GoldSavingsPlan) => void;
}
