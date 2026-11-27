/**
 * DigitGold - Gold Savings Schemes ViewModel (MVVM - ViewModel Layer)
 * Manages schemes list from GET /scheme-types API, plan selection,
 * active schemes, and rate ticker integration.
 */

import { useState, useCallback, useEffect } from 'react';
import { useGoldRates } from '../../../shared/hooks/useGoldRates';
import { formatChange } from '../../../shared/utils/format.utils';
import {
  SAVINGS_SCHEMES_LIST,
  MOCK_ACTIVE_PLANS,
  GoldSavingsPlan,
  ActivePlan,
  mapSchemeTypesToPlans,
} from '../models/schemes.model';
import { schemesApi } from '../services/schemesApi';

export interface UseSchemesViewModelProps {
  onBack?: () => void;
  onSelectPlan?: (plan: GoldSavingsPlan) => void;
  onStartScheme?: () => void;
  onActivePlanPay?: (plan: ActivePlan) => void;
  initialPlans?: GoldSavingsPlan[];
}

export function useSchemesViewModel({
  onBack,
  onSelectPlan,
  onStartScheme,
  onActivePlanPay,
  initialPlans,
}: UseSchemesViewModelProps = {}) {
  const rateState = useGoldRates();
  const rows = rateState.rates?.rows || [];
  const latestRate = rows.length ? rows[rows.length - 1] : undefined;
  const previousRate = rows.length > 1 ? rows[rows.length - 2] : undefined;
  const rateChange =
    latestRate && previousRate
      ? formatChange(
          latestRate.gold24_inr_per_10g,
          previousRate.gold24_inr_per_10g
        )
      : undefined;

  const [plans, setPlans] = useState<GoldSavingsPlan[]>(
    initialPlans || SAVINGS_SCHEMES_LIST
  );
  const [activePlans, setActivePlans] = useState<ActivePlan[]>(MOCK_ACTIVE_PLANS);
  const [activeTab, setActiveTab] = useState<'plans' | 'active'>('plans');
  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    plans[0]?.id || '6'
  );
  const [suggestedEma] = useState<number>(5000);
  const [bonusEstimate] = useState<number>(5000);
  const [isPlansLoading, setIsPlansLoading] = useState<boolean>(false);
  const [plansError, setPlansError] = useState<string | null>(null);

  /**
   * Fetches active scheme types from GET {{baseUrl}}/scheme-types
   */
  const loadSchemeTypes = useCallback(async () => {
    setIsPlansLoading(true);
    setPlansError(null);
    try {
      const response = await schemesApi.getSchemeTypes();
      if (
        response &&
        response.data &&
        Array.isArray(response.data) &&
        response.data.length > 0
      ) {
        const mappedPlans = mapSchemeTypesToPlans(response.data);
        setPlans(mappedPlans);
        if (mappedPlans.length > 0) {
          setSelectedPlanId((prev) => {
            const exists = mappedPlans.some((p) => p.id === prev);
            return exists ? prev : mappedPlans[0].id;
          });
        }
      }
    } catch (err: any) {
      const message =
        err?.message || 'Unable to fetch scheme types from server';
      console.warn(
        '[useSchemesViewModel] API request failed, keeping active plans fallback:',
        message
      );
      setPlansError(message);
    } finally {
      setIsPlansLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSchemeTypes();
  }, [loadSchemeTypes]);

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
    rateChange: rateChange
      ? `${rateChange.amount} (${rateChange.percent})`
      : 'Latest daily rate',
    isRateLoading: rateState.loading && !latestRate,
    isRateOffline: rateState.offline,
    rateError: rateState.error,
    rateDate: latestRate?.date,
    suggestedEma,
    bonusEstimate,
    isPlansLoading,
    plansError,
    refreshPlans: loadSchemeTypes,
    handlePlanPress,
    handleStart,
    handleActivePlanPay: onActivePlanPay,
    handleBack: onBack,
  };
}

export default useSchemesViewModel;
