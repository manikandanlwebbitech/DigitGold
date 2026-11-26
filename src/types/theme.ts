/**
 * DigitGold - Theme Types
 */

import type { ReactNode } from 'react';
import type {
  ColorsType,
  SpacingType,
  LayoutType,
  TypographyType,
  RadiiType,
} from './design';
import type { ColorThemeName } from '../designs/colors';

export type ThemeMode = 'light' | 'dark';
export type { ColorThemeName };

export interface AppTheme {
  mode: ThemeMode;
  isDark: boolean;
  colorTheme: ColorThemeName;
  colors: ColorsType;
  spacing: SpacingType;
  layout: LayoutType;
  typography: TypographyType;
  radii: RadiiType;
}

export interface ThemeContextValue {
  theme: AppTheme;
  mode: ThemeMode;
  isDark: boolean;
  colorTheme: ColorThemeName;
  setColorTheme: (colorTheme: ColorThemeName) => void;
  setMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

export interface ThemeProviderProps {
  children: ReactNode;
  initialMode?: ThemeMode;
  initialColorTheme?: ColorThemeName;
}
