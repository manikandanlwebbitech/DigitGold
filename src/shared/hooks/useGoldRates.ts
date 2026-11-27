import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  fetchDailyRates,
  parseDailyRates,
  type DailyRatesResponse,
} from '../../services/ratesApi';

const CACHE_KEY = '@digit_gold_daily_rates_v1';

export interface UseGoldRatesResult {
  rates: DailyRatesResponse | null;
  loading: boolean;
  refreshing: boolean;
  offline: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function useGoldRates(): UseGoldRatesResult {
  const [rates, setRates] = useState<DailyRatesResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [offline, setOffline] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ratesRef = useRef<DailyRatesResponse | null>(null);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    setError(null);
    if (!ratesRef.current) setLoading(true);
    try {
      const freshRates = await fetchDailyRates();
      ratesRef.current = freshRates;
      setRates(freshRates);
      setOffline(false);
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(freshRates)).catch(() => undefined);
    } catch {
      setOffline(true);
      if (!ratesRef.current) {
        setError('Could not load rates. Check your connection and try again.');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    const loadCacheThenRefresh = async () => {
      try {
        const cachedJson = await AsyncStorage.getItem(CACHE_KEY);
        if (cachedJson) {
          const cachedRates = parseDailyRates(JSON.parse(cachedJson) as unknown);
          if (mounted) {
            ratesRef.current = cachedRates;
            setRates(cachedRates);
          }
        }
      } catch {
        if (mounted) await AsyncStorage.removeItem(CACHE_KEY).catch(() => undefined);
      }
      if (mounted) await refresh();
    };

    void loadCacheThenRefresh();
    return () => {
      mounted = false;
    };
  }, [refresh]);

  useEffect(() => {
    let previousState = String(AppState.currentState || 'active');
    const subscription = AppState.addEventListener('change', (nextState) => {
      const wasBackgrounded = previousState === 'inactive' || previousState === 'background';
      previousState = nextState;
      if (wasBackgrounded && nextState === 'active') void refresh();
    });
    return () => subscription.remove();
  }, [refresh]);

  return { rates, loading, refreshing, offline, error, refresh };
}
