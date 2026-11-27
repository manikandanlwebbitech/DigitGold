/**
 * DigitGold - Extracted UI Color Palettes & Tab Navigation Tokens
 */

export interface ColorScale {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  850: string;
  900: string;
  950: string;
  [key: string]: string;
}

export interface TabBarColors {
  background: string;
  backgroundGradient: readonly [string, string, string];
  activePill: string;
  activePillGradient: readonly [string, string];
  activePillBorder: string;
  activeIcon: string;
  activeText: string;
  inactiveIcon: string;
  inactiveText: string;
  inactiveIconMuted: string;
  inactiveTextMuted: string;
  borderTop: string;
  glow: string;
  shadow: string;
}

export interface DeepNavTheme {
  tabBar: TabBarColors;
  brand: {
    primary: string;
    dark: string;
    light: string;
  };
  wine: ColorScale & {
    barBg: string;
    barBgDark: string;
    barBgTop: string;
    activeContent: string;
  };
  gold: ColorScale & {
    pillBg: string;
    pillBgLight: string;
    pillBorder: string;
  };
}

export const wineSpectrum = {
  50: '#FDF2F5',
  100: '#FBE4EB',
  200: '#F5C4D3',
  300: '#EB94AF',
  400: '#D95882',
  500: '#962C52',
  600: '#661B36',
  700: '#54122C',
  800: '#4E0624',
  850: '#450D20',
  900: '#3B0A1A',
  950: '#26040F',
  barBg: '#54122C',
  barBgDark: '#3B0A1A',
  barBgTop: '#6F1E3C',
  activeContent: '#4E0624',
} as const;

export const warmGoldSpectrum = {
  50: '#FFFDF5',
  100: '#FEF9E7',
  200: '#FDF1C7',
  300: '#FBE49B',
  400: '#FAD980',
  500: '#FED987',
  600: '#F2D68E',
  700: '#D4AA4F',
  800: '#A77D2A',
  850: '#8E671D',
  900: '#785412',
  950: '#4E3506',
  pillBg: '#FED987',
  pillBgLight: '#FEF3C7',
  pillBorder: '#F2D68E',
} as const;

export const brandSpectrum = {
  primary: '#54122C',
  dark: '#3B0A1A',
  light: '#FDF2F5',
} as const;

export const tabBarNavColors: TabBarColors = {
  background: wineSpectrum.barBg,
  backgroundGradient: ['#6F1E3C', '#54122C', '#3B0A1A'] as const,
  activePill: warmGoldSpectrum.pillBg,
  activePillGradient: ['#FFF0B8', '#FED987'] as const,
  activePillBorder: warmGoldSpectrum.pillBorder,
  activeIcon: wineSpectrum.activeContent,
  activeText: wineSpectrum.activeContent,
  inactiveIcon: '#FFFFFF',
  inactiveText: '#FFFFFF',
  inactiveIconMuted: 'rgba(255, 255, 255, 0.75)',
  inactiveTextMuted: 'rgba(255, 255, 255, 0.75)',
  borderTop: 'rgba(255, 255, 255, 0.05)',
  glow: 'rgba(254, 217, 135, 0.35)',
  shadow: 'rgba(84, 18, 44, 0.35)',
};

export const color = {
  brand: brandSpectrum,
  tabBar: tabBarNavColors,
  wine: wineSpectrum,
  gold: warmGoldSpectrum,
  goldPrimary: '#EAB308',
  common: {
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
  },
} as const;

export const colors = color;

export const createDeepNavTheme = (overrides?: Partial<TabBarColors>): DeepNavTheme => ({
  tabBar: {
    ...tabBarNavColors,
    ...overrides,
  },
  brand: brandSpectrum,
  wine: wineSpectrum,
  gold: warmGoldSpectrum,
});

export default color;
