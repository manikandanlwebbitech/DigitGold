/**
 * DigitGold - Theme Context & Custom Hook
 * Provides dynamic switching between Light and Luxury Dark DigiGold Themes
 * along with rich palettes: Classic Gold, Royal Green, Purple, Red, and Black
 */

import React, { createContext, useContext, useState, useMemo } from 'react';
import { getTheme, theme as defaultTheme } from './theme';
import type { AppTheme, ThemeMode, ColorThemeName } from './types';
import type { ThemeContextValue, ThemeProviderProps } from '../types/theme';

const ThemeContext = createContext<ThemeContextValue>({
  theme: defaultTheme,
  mode: 'light',
  isDark: false,
  colorTheme: 'classic',
  setColorTheme: () => {},
  setMode: () => {},
  toggleTheme: () => {},
});

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialMode = 'light',
  initialColorTheme = 'classic',
}) => {
  const [mode, setMode] = useState<ThemeMode>(initialMode);
  const [colorTheme, setColorTheme] = useState<ColorThemeName>(initialColorTheme);

  const toggleTheme = () => {
    setMode((prev: ThemeMode) => (prev === 'light' ? 'dark' : 'light'));
  };

  const currentTheme = useMemo<AppTheme>(() => {
    return getTheme(colorTheme, mode);
  }, [colorTheme, mode]);

  return (
    <ThemeContext.Provider
      value={{
        theme: currentTheme,
        mode,
        isDark: mode === 'dark',
        colorTheme,
        setColorTheme,
        setMode,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

const defaultThemeValue: ThemeContextValue = {
  theme: defaultTheme,
  mode: 'light',
  isDark: false,
  colorTheme: 'classic',
  setColorTheme: () => {},
  setMode: () => {},
  toggleTheme: () => {},
};

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  return context || defaultThemeValue;
};
