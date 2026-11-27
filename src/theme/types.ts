/**
 * DigitGold - Theme Types
 */

import type { ColorsType, ColorThemeName } from './colors';
import type { SpacingType, LayoutType } from './spacing';
import type { TypographyType } from './typography';
import type { RadiiType } from './radius';

export type ThemeMode = 'light' | 'dark';
export type { ColorThemeName, ColorsType, SpacingType, LayoutType, TypographyType, RadiiType };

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
