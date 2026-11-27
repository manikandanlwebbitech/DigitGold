/** Home dashboard state and user actions. */

import { useCallback } from 'react';
import { useGoldRates } from '../../../hooks/useGoldRates';
import { HomeDashboardData, INITIAL_HOME_DASHBOARD_DATA } from '../models/home.model';

export interface UseHomeViewModelProps {
  onNavigate?: (screen: string) => void;
}

export function useHomeViewModel({ onNavigate }: UseHomeViewModelProps = {}) {
  const rateState = useGoldRates();
  const latest = rateState.rates?.rows[rateState.rates.rows.length - 1];

  const handleQuickAction = useCallback(
    (route: string) => onNavigate?.(route),
    [onNavigate],
  );
  const handleSchemePress = useCallback(
    (_schemeId: string) => onNavigate?.('GoldSavingsSchemes'),
    [onNavigate],
  );
  const handleViewAllSchemes = useCallback(
    () => onNavigate?.('GoldSavingsSchemes'),
    [onNavigate],
  );
  const handlePortfolioDetails = useCallback(
    () => onNavigate?.('GoldHistory'),
    [onNavigate],
  );

  const data: HomeDashboardData = INITIAL_HOME_DASHBOARD_DATA;
  return {
    userName: data.userName,
    greeting: data.greeting,
    liveRate: data.liveRate,
    rateRows: rateState.rates?.rows || [],
    portfolio: data.portfolio,
    activeScheme: data.activeScheme,
    quickActions: data.quickActions,
    isRefreshing: rateState.refreshing,
    isRateLoading: rateState.loading && !latest,
    isRateOffline: rateState.offline,
    rateError: rateState.error || '',
    refreshRate: rateState.refresh,
    handleQuickAction,
    handleSchemePress,
    handleViewAllSchemes,
    handlePortfolioDetails,
  };
}
