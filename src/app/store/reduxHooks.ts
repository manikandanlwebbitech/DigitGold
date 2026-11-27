import {
  ReactReduxContext,
  TypedUseSelectorHook,
  useDispatch,
  useSelector,
} from 'react-redux';
import { useContext } from 'react';
import type { AppDispatch, RootState } from './store';

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useSafeAppDispatch = (): AppDispatch | null => {
  const context = useContext(ReactReduxContext);
  return context ? (context.store.dispatch as AppDispatch) : null;
};

export function useSafeAppSelector<T>(
  selector: (state: RootState) => T,
  fallback: T,
): T {
  const context = useContext(ReactReduxContext);
  if (!context) return fallback;
  return selector(context.store.getState() as RootState);
}
