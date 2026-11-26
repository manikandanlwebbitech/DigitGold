/**
 * DigitGold - Redux Typed Hooks
 */

import { TypedUseSelectorHook, useDispatch, useSelector, ReactReduxContext } from 'react-redux';
import { useContext } from 'react';
import type { RootState, AppDispatch } from './store';

// Primary typed hooks for use within Provider
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

/**
 * Safe Dispatch Hook
 * Gracefully returns AppDispatch when mounted inside a Redux Provider,
 * or null when running in standalone tests without Provider.
 */
export const useSafeAppDispatch = (): AppDispatch | null => {
  const context = useContext(ReactReduxContext);
  return context ? (context.store.dispatch as AppDispatch) : null;
};

/**
 * Safe Selector Hook
 * Safely accesses Redux state if Provider exists, otherwise returns fallback.
 */
export function useSafeAppSelector<T>(
  selector: (state: RootState) => T,
  fallback: T
): T {
  const context = useContext(ReactReduxContext);
  if (!context) {
    return fallback;
  }
  return selector(context.store.getState() as RootState);
}
