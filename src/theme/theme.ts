/**
 * DigitGold - Primary Theme Configuration
 * Supports Dynamic Color Themes (Classic Gold, Royal Green, Purple, Red, Black)
 * with Light & Luxury Dark Modes
 */

import {
  themeColorPalettes,
  ColorThemeName,
  colors,
  color,
} from './colors';
import { spacing, layout } from './spacing';
import { typography } from './typography';
import { radii } from './radius';
import { AppTheme, ThemeMode } from './types';

export const getTheme = (
  colorTheme: ColorThemeName = 'classic',
  mode: ThemeMode = 'light'
): AppTheme => {
  const palette = themeColorPalettes[colorTheme] || themeColorPalettes.classic;
  const themeColors = mode === 'dark' ? palette.dark : palette.light;

  return {
    mode,
    isDark: mode === 'dark',
    colorTheme,
    colors: themeColors,
    spacing,
    layout,
    typography,
    radii,
  };
};

export const theme: AppTheme = getTheme('classic', 'light');
export const darkTheme: AppTheme = getTheme('classic', 'dark');
export { color, colors } from './colors';

export default theme;
