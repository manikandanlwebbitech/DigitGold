import { createRef } from 'react';
import type { ScreenName } from './navigation.types';

export interface NavigationHandler {
  navigate: (screen: ScreenName, params?: any) => void;
  goBack: () => void;
  reset: (screen: ScreenName) => void;
}

export const navigationRef = createRef<NavigationHandler>();

export const navigate = (screen: ScreenName, params?: any): void => {
  navigationRef.current?.navigate(screen, params);
};

export const goBack = (): void => {
  navigationRef.current?.goBack();
};

export const reset = (screen: ScreenName): void => {
  navigationRef.current?.reset(screen);
};

export default navigationRef;
