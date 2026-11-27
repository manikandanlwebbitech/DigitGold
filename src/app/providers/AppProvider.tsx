import React, { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store } from '../store';
import { ThemeProvider } from '../../theme/ThemeContext';

export interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </SafeAreaProvider>
    </Provider>
  );
};

export default AppProvider;
