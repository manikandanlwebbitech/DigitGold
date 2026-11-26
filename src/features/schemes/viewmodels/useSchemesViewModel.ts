/**
 * DigitGold - Gold Savings Schemes ViewModel (MVVM - ViewModel Layer)
 * Manages schemes list, selection, plan calculator, and enrollments
 */

import { useState, useCallback } from 'react';
import { useGoldRates } from '../../../hooks/useGoldRates';
import { formatChange } from '../../../utils/format';
import {
  SAVINGS_SCHEMES_LIST,
  MOCK_ACTIVE_PLANS,
  GoldSavingsPlan,
  ActivePlan,
} from '../models/schemes.model';

export interface UseSchemesViewModelProps {
  onBack?: () => void;
  onSelectPlan?: (plan: GoldSavingsPlan) => void;
  onStartScheme?: () => void;
  onActivePlanPay?: (plan: ActivePlan) => void;
}

export function useSchemesViewModel({
  onBack,
  onSelectPlan,
  onStartScheme,
  onActivePlanPay,
}: UseSchemesViewModelProps = {}) {
  const rateState = useGoldRates();
  const rows = rateState.rates?.rows || [];
  const latestRate = rows.length ? rows[rows.length - 1] : undefined;
  const previousRate = rows.length > 1 ? rows[rows.length - 2] : undefined;
  const rateChange = latestRate && previousRate
    ? formatChange(latestRate.gold24_inr_per_10g, previousRate.gold24_inr_per_10g)
    : undefined;
  const [plans] = useState<GoldSavingsPlan[]>(SAVINGS_SCHEMES_LIST);
  const [activePlans, setActivePlans] = useState<ActivePlan[]>(MOCK_ACTIVE_PLANS);
  const [activeTab, setActiveTab] = useState<'plans' | 'active'>('plans');
  const [selectedPlanId, setSelectedPlanId] = useState<string>('plan-1');
  const [suggestedEma] = useState<number>(5000);
  const [bonusEstimate] = useState<number>(5000);

  const handlePlanPress = useCallback(
    (plan: GoldSavingsPlan) => {
      setSelectedPlanId(plan.id);
      if (onSelectPlan) {
        onSelectPlan(plan);
      }
    },
    [onSelectPlan]
  );

  const handleStart = useCallback(() => {
    if (onStartScheme) {
      onStartScheme();
    }
  }, [onStartScheme]);

  return {
    plans,
    activePlans,
    activeTab,
    setActiveTab,
    selectedPlanId,
    liveRate: latestRate ? latestRate.gold24_inr_per_10g / 10 : 0,
    rateChange: rateChange ? `${rateChange.amount} (${rateChange.percent})` : 'Latest daily rate',
    isRateLoading: rateState.loading && !latestRate,
    isRateOffline: rateState.offline,
    rateError: rateState.error,
    rateDate: latestRate?.date,
    suggestedEma,
    bonusEstimate,
    handlePlanPress,
    handleStart,
    handleActivePlanPay: onActivePlanPay,
    handleBack: onBack,
  };
}
