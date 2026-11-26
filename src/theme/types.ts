/**
 * DigitGold - Theme Types
 */

import { ColorsType, ColorThemeName } from '../designs/colors';
import { SpacingType, LayoutType } from '../designs/spacing';
import { TypographyType } from '../designs/typography';
import { RadiiType } from '../designs/radii';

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
