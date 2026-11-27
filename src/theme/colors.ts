/**
 * DigitGold - Design System Colors
 * Supports both Light theme and DigiGold Asset Management Dark theme
 */

import {
  tabBarNavColors,
  TabBarColors,
  brandSpectrum,
  wineSpectrum,
  warmGoldSpectrum,
} from './palettes';

export interface ColorsType {
  brand?: {
    primary: string;
    dark: string;
    light: string;
  };
  navy: {
    950: string;
    900: string;
    850: string;
    800: string;
    700: string;
    600: string;
    500: string;
  };
  gold: {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
    accent: string;
    pill: string;
    tintedBg: string;
    tintedBorder: string;
    deep: string;
    dark: string;
  };
  slate: {
    25: string;
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
  };
  surface: {
    background: string;
    screenLight: string;
    card: string;
    cardNavy: string;
    cardGoldTint: string;
    overlay: string;
    inputBg: string;
    chipInactive: string;
  };
  text: {
    primary: string;
    secondary: string;
    muted: string;
    light: string;
    white: string;
    gold: string;
    goldBright: string;
    navy: string;
  };
  status: {
    success: string;
    successBg: string;
    successBorder: string;
    warning: string;
    warningBg: string;
    error: string;
    errorBg: string;
    info: string;
    infoBg: string;
  };
  members: {
    appa: string;
    amma: string;
    anna: string;
    akka: string;
    you: string;
  };
  gradients: {
    goldPrimary: readonly string[];
    goldGlow: readonly string[];
    goldButton: readonly string[];
    navyCard: readonly string[];
    navyHeader: readonly string[];
    festivalHero: readonly string[];
    diyaFlame: readonly string[];
    progressBar: readonly string[];
    sparkline: readonly string[];
  };
  common: {
    white: string;
    black: string;
    transparent: string;
    borderLight: string;
    divider: string;
  };
  tabBar?: TabBarColors;
}

export const colors: ColorsType = {
  brand: brandSpectrum,
  // Brand Deep Navy Palette
  navy: {
    950: '#070D1E',
    900: '#0B1530',
    850: '#0F1C3F',
    800: '#14234E',
    700: '#1C3168',
    600: '#233E82',
    500: '#2C4F9C',
  },

  // Brand 24K Gold Palette
  gold: {
    50: '#FFFDF0',
    100: '#FFFBE6',
    200: '#FEF3C7',
    300: '#FDE68A',
    400: '#FACC15',
    500: '#EAB308', // Primary Gold
    600: '#CA8A04',
    700: '#A16207',
    800: '#854D0E',
    900: '#713F12',
    accent: '#E6A817',
    pill: '#FFF8E6',
    tintedBg: '#FFF7E8',
    tintedBorder: '#FDE7BE',
    deep: '#D9900B',
    dark: '#8F5904',
  },

  // Neutral Grayscale & Slate
  slate: {
    25: '#FCFCFD',
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
  },

  // Surface & Layout Colors
  surface: {
    background: '#F1F4F9',
    screenLight: '#F8FAFC',
    card: '#FFFFFF',
    cardNavy: '#0F1C3F',
    cardGoldTint: '#FFF7E8',
    overlay: 'rgba(7, 13, 30, 0.65)',
    inputBg: '#F8FAFC',
    chipInactive: '#F8FAFC',
  },

  // Typography Colors
  text: {
    primary: '#0F172A',
    secondary: '#475569',
    muted: '#64748B',
    light: '#94A3B8',
    white: '#FFFFFF',
    gold: '#CA8A04',
    goldBright: '#FACC15',
    navy: '#0B1530',
  },

  // Semantic & Status Colors
  status: {
    success: '#10B981',
    successBg: '#ECFDF5',
    successBorder: '#A7F3D0',
    warning: '#F59E0B',
    warningBg: '#FFFBEB',
    error: '#EF4444',
    errorBg: '#FEF2F2',
    info: '#3B82F6',
    infoBg: '#EFF6FF',
  },

  // Family Member Contribution Chart Colors
  members: {
    appa: '#2962FF',
    amma: '#40C4FF',
    anna: '#FF9100',
    akka: '#FFAB91',
    you: '#00C853',
  },

  // Gradients (Represented as Color Arrays)
  gradients: {
    goldPrimary: ['#FDE68A', '#EAB308', '#CA8A04'],
    goldGlow: ['#FFF2A3', '#E5A61E'],
    goldButton: ['#F59E0B', '#EAB308', '#D97706'],
    navyCard: ['#101B3B', '#080E21'],
    navyHeader: ['#070D1E', '#0B1530'],
    festivalHero: ['#3A0E00', '#1A0500'],
    diyaFlame: ['#FF6B00', '#FACC15', '#FFFBEB'],
    progressBar: ['#FACC15', '#EAB308'],
    sparkline: ['rgba(234, 179, 8, 0.35)', 'rgba(234, 179, 8, 0)'],
  },

  // Constant Utilities
  common: {
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
    borderLight: '#F1F5F9',
    divider: '#E2E8F0',
  },
  tabBar: tabBarNavColors,
};

// Luxury Dark Theme Colors (Based on DigiGold Asset Management UI in Image 2)
export const darkColors: ColorsType = {
  navy: {
    950: '#050811',
    900: '#0A0E17',
    850: '#0D1322',
    800: '#11182B',
    700: '#18223C',
    600: '#233156',
    500: '#2F4170',
  },
  gold: {
    ...colors.gold,
    pill: '#241F10',
    tintedBg: '#1A180E',
    tintedBorder: 'rgba(234, 179, 8, 0.3)',
  },
  slate: {
    25: '#0B0F19',
    50: '#111726',
    100: '#182033',
    200: '#222C42',
    300: '#334155',
    400: '#64748B',
    500: '#94A3B8',
    600: '#CBD5E1',
    700: '#E2E8F0',
    800: '#F1F5F9',
    900: '#FFFFFF',
  },
  surface: {
    background: '#0A0E17', // Rich asset management dark background
    screenLight: '#0D121E',
    card: '#131927', // Clean elevated dark card
    cardNavy: '#080B13',
    cardGoldTint: 'rgba(234, 179, 8, 0.1)',
    overlay: 'rgba(0, 0, 0, 0.8)',
    inputBg: '#182033',
    chipInactive: '#182033',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#CBD5E1',
    muted: '#94A3B8',
    light: '#64748B',
    white: '#FFFFFF',
    gold: '#F5C042',
    goldBright: '#FDE047',
    navy: '#CBD5E1',
  },
  status: {
    success: '#10B981',
    successBg: '#062B1D',
    successBorder: '#0F5138',
    warning: '#F59E0B',
    warningBg: '#2E1E05',
    error: '#EF4444',
    errorBg: '#2E0E0E',
    info: '#3B82F6',
    infoBg: '#0B2247',
  },
  members: colors.members,
  gradients: {
    ...colors.gradients,
    navyCard: ['#161D2E', '#0D121F'],
    navyHeader: ['#0A0E17', '#080C14'],
  },
  common: {
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
    borderLight: '#1C2538',
    divider: '#1C2538',
  },
  tabBar: tabBarNavColors,
};

// ==========================================
// 1. Royal Green Palette (Emerald & Jade Luxury)
// ==========================================
export const royalGreenColors: ColorsType = {
  navy: {
    950: '#022C22',
    900: '#064E3B',
    850: '#065F46',
    800: '#047857',
    700: '#059669',
    600: '#10B981',
    500: '#34D399',
  },
  gold: {
    ...colors.gold,
    accent: '#10B981',
    pill: '#ECFDF5',
    tintedBg: '#F0FDF4',
    tintedBorder: '#A7F3D0',
    deep: '#047857',
    dark: '#064E3B',
  },
  slate: colors.slate,
  surface: {
    background: '#F0FDF4',
    screenLight: '#F7FEFA',
    card: '#FFFFFF',
    cardNavy: '#064E3B',
    cardGoldTint: '#ECFDF5',
    overlay: 'rgba(2, 44, 34, 0.7)',
    inputBg: '#F0FDF4',
    chipInactive: '#E6F9F0',
  },
  text: {
    primary: '#022C22',
    secondary: '#065F46',
    muted: '#047857',
    light: '#6EE7B7',
    white: '#FFFFFF',
    gold: '#059669',
    goldBright: '#10B981',
    navy: '#064E3B',
  },
  status: colors.status,
  members: colors.members,
  gradients: {
    ...colors.gradients,
    goldPrimary: ['#A7F3D0', '#10B981', '#047857'],
    goldGlow: ['#D1FAE5', '#34D399'],
    goldButton: ['#10B981', '#059669', '#047857'],
    navyCard: ['#064E3B', '#022C22'],
    navyHeader: ['#022C22', '#064E3B'],
    progressBar: ['#34D399', '#059669'],
    sparkline: ['rgba(16, 185, 129, 0.4)', 'rgba(16, 185, 129, 0)'],
  },
  common: colors.common,
};

export const darkRoyalGreenColors: ColorsType = {
  navy: {
    950: '#011A14',
    900: '#02261D',
    850: '#033327',
    800: '#044233',
    700: '#065743',
    600: '#087358',
    500: '#0C9472',
  },
  gold: {
    ...colors.gold,
    accent: '#34D399',
    pill: '#032319',
    tintedBg: '#021B13',
    tintedBorder: 'rgba(52, 211, 153, 0.3)',
    deep: '#10B981',
    dark: '#059669',
  },
  slate: darkColors.slate,
  surface: {
    background: '#03170F',
    screenLight: '#052016',
    card: '#082C1E',
    cardNavy: '#021B13',
    cardGoldTint: 'rgba(16, 185, 129, 0.1)',
    overlay: 'rgba(0, 0, 0, 0.82)',
    inputBg: '#052317',
    chipInactive: '#052317',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#A7F3D0',
    muted: '#6EE7B7',
    light: '#34D399',
    white: '#FFFFFF',
    gold: '#34D399',
    goldBright: '#6EE7B7',
    navy: '#A7F3D0',
  },
  status: darkColors.status,
  members: colors.members,
  gradients: {
    ...colors.gradients,
    goldPrimary: ['#6EE7B7', '#10B981', '#047857'],
    goldGlow: ['#A7F3D0', '#10B981'],
    goldButton: ['#10B981', '#059669', '#047857'],
    navyCard: ['#0B3827', '#031C13'],
    navyHeader: ['#03170F', '#072A1C'],
    progressBar: ['#6EE7B7', '#10B981'],
    sparkline: ['rgba(16, 185, 129, 0.45)', 'rgba(16, 185, 129, 0)'],
  },
  common: {
    ...darkColors.common,
    borderLight: '#0E3B29',
    divider: '#0E3B29',
  },
};

// ==========================================
// 2. Royal Purple Palette (Imperial Plum & Violet)
// ==========================================
export const purpleColors: ColorsType = {
  navy: {
    950: '#17031C',
    900: '#24062B',
    850: '#2E0836',
    800: '#3B0A45',
    700: '#581C87',
    600: '#7E22CE',
    500: '#A855F7',
  },
  gold: {
    ...colors.gold,
    accent: '#A855F7',
    pill: '#FAF5FF',
    tintedBg: '#F3E8FF',
    tintedBorder: '#E9D5FF',
    deep: '#7E22CE',
    dark: '#581C87',
  },
  slate: colors.slate,
  surface: {
    background: '#FAF5FF',
    screenLight: '#FBF8FE',
    card: '#FFFFFF',
    cardNavy: '#2E0836',
    cardGoldTint: '#F3E8FF',
    overlay: 'rgba(23, 3, 28, 0.72)',
    inputBg: '#FAF5FF',
    chipInactive: '#F3E8FF',
  },
  text: {
    primary: '#17031C',
    secondary: '#581C87',
    muted: '#7E22CE',
    light: '#C084FC',
    white: '#FFFFFF',
    gold: '#7E22CE',
    goldBright: '#A855F7',
    navy: '#2E0836',
  },
  status: colors.status,
  members: colors.members,
  gradients: {
    ...colors.gradients,
    goldPrimary: ['#E9D5FF', '#A855F7', '#6B21A8'],
    goldGlow: ['#F3E8FF', '#C084FC'],
    goldButton: ['#A855F7', '#7E22CE', '#581C87'],
    navyCard: ['#2E0836', '#17031C'],
    navyHeader: ['#17031C', '#2E0836'],
    progressBar: ['#C084FC', '#7E22CE'],
    sparkline: ['rgba(168, 85, 247, 0.4)', 'rgba(168, 85, 247, 0)'],
  },
  common: colors.common,
};

export const darkPurpleColors: ColorsType = {
  navy: {
    950: '#0F0112',
    900: '#17031C',
    850: '#1F0426',
    800: '#2A0633',
    700: '#3D094A',
    600: '#530D64',
    500: '#6C1182',
  },
  gold: {
    ...colors.gold,
    accent: '#C084FC',
    pill: '#210529',
    tintedBg: '#190320',
    tintedBorder: 'rgba(192, 132, 252, 0.3)',
    deep: '#A855F7',
    dark: '#7E22CE',
  },
  slate: darkColors.slate,
  surface: {
    background: '#12021A',
    screenLight: '#180322',
    card: '#220730',
    cardNavy: '#17031C',
    cardGoldTint: 'rgba(168, 85, 247, 0.1)',
    overlay: 'rgba(0, 0, 0, 0.85)',
    inputBg: '#1D0427',
    chipInactive: '#1D0427',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#E9D5FF',
    muted: '#C084FC',
    light: '#A855F7',
    white: '#FFFFFF',
    gold: '#C084FC',
    goldBright: '#E879F9',
    navy: '#E9D5FF',
  },
  status: darkColors.status,
  members: colors.members,
  gradients: {
    ...colors.gradients,
    goldPrimary: ['#E9D5FF', '#C084FC', '#7E22CE'],
    goldGlow: ['#F3E8FF', '#A855F7'],
    goldButton: ['#A855F7', '#7E22CE', '#581C87'],
    navyCard: ['#2F0842', '#14011C'],
    navyHeader: ['#12021A', '#250535'],
    progressBar: ['#E879F9', '#A855F7'],
    sparkline: ['rgba(192, 132, 252, 0.45)', 'rgba(192, 132, 252, 0)'],
  },
  common: {
    ...darkColors.common,
    borderLight: '#380B4D',
    divider: '#380B4D',
  },
};

// ==========================================
// 3. Royal Red Palette (Ruby & Crimson Luxury)
// ==========================================
export const redColors: ColorsType = {
  navy: {
    950: '#200303',
    900: '#380505',
    850: '#450A0A',
    800: '#7F1D1D',
    700: '#991B1B',
    600: '#B91C1C',
    500: '#DC2626',
  },
  gold: {
    ...colors.gold,
    accent: '#EF4444',
    pill: '#FEF2F2',
    tintedBg: '#FEE2E2',
    tintedBorder: '#FECACA',
    deep: '#DC2626',
    dark: '#991B1B',
  },
  slate: colors.slate,
  surface: {
    background: '#FFF5F5',
    screenLight: '#FDF7F7',
    card: '#FFFFFF',
    cardNavy: '#450A0A',
    cardGoldTint: '#FEE2E2',
    overlay: 'rgba(32, 3, 3, 0.72)',
    inputBg: '#FFF5F5',
    chipInactive: '#FEE2E2',
  },
  text: {
    primary: '#200303',
    secondary: '#7F1D1D',
    muted: '#B91C1C',
    light: '#F87171',
    white: '#FFFFFF',
    gold: '#DC2626',
    goldBright: '#EF4444',
    navy: '#450A0A',
  },
  status: colors.status,
  members: colors.members,
  gradients: {
    ...colors.gradients,
    goldPrimary: ['#FECACA', '#EF4444', '#B91C1C'],
    goldGlow: ['#FEE2E2', '#F87171'],
    goldButton: ['#EF4444', '#DC2626', '#991B1B'],
    navyCard: ['#450A0A', '#200303'],
    navyHeader: ['#200303', '#450A0A'],
    progressBar: ['#F87171', '#DC2626'],
    sparkline: ['rgba(239, 68, 68, 0.4)', 'rgba(239, 68, 68, 0)'],
  },
  common: colors.common,
};

export const darkRedColors: ColorsType = {
  navy: {
    950: '#120202',
    900: '#1C0303',
    850: '#2A0505',
    800: '#3D0707',
    700: '#540A0A',
    600: '#750E0E',
    500: '#9B1414',
  },
  gold: {
    ...colors.gold,
    accent: '#F87171',
    pill: '#240606',
    tintedBg: '#1C0404',
    tintedBorder: 'rgba(248, 113, 113, 0.3)',
    deep: '#EF4444',
    dark: '#B91C1C',
  },
  slate: darkColors.slate,
  surface: {
    background: '#180404',
    screenLight: '#200606',
    card: '#330A0A',
    cardNavy: '#200303',
    cardGoldTint: 'rgba(239, 68, 68, 0.1)',
    overlay: 'rgba(0, 0, 0, 0.85)',
    inputBg: '#220606',
    chipInactive: '#220606',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#FECACA',
    muted: '#F87171',
    light: '#EF4444',
    white: '#FFFFFF',
    gold: '#F87171',
    goldBright: '#FCA5A5',
    navy: '#FECACA',
  },
  status: darkColors.status,
  members: colors.members,
  gradients: {
    ...colors.gradients,
    goldPrimary: ['#FCA5A5', '#EF4444', '#991B1B'],
    goldGlow: ['#FECACA', '#EF4444'],
    goldButton: ['#EF4444', '#DC2626', '#991B1B'],
    navyCard: ['#420B0B', '#1C0303'],
    navyHeader: ['#180404', '#2C0606'],
    progressBar: ['#FCA5A5', '#DC2626'],
    sparkline: ['rgba(239, 68, 68, 0.45)', 'rgba(239, 68, 68, 0)'],
  },
  common: {
    ...darkColors.common,
    borderLight: '#4A0D0D',
    divider: '#4A0D0D',
  },
};

// ==========================================
// 4. Luxury Black Palette (AMOLED Obsidian & 24K Gold)
// ==========================================
export const blackColors: ColorsType = {
  navy: {
    950: '#000000',
    900: '#0A0A0A',
    850: '#141414',
    800: '#1E1E1E',
    700: '#2A2A2A',
    600: '#3D3D3D',
    500: '#525252',
  },
  gold: colors.gold,
  slate: colors.slate,
  surface: {
    background: '#F4F4F6',
    screenLight: '#FAFAFB',
    card: '#FFFFFF',
    cardNavy: '#1E1E1E',
    cardGoldTint: '#FFF7E8',
    overlay: 'rgba(0, 0, 0, 0.75)',
    inputBg: '#F4F4F6',
    chipInactive: '#E5E5E7',
  },
  text: {
    primary: '#0A0A0A',
    secondary: '#404040',
    muted: '#737373',
    light: '#A3A3A3',
    white: '#FFFFFF',
    gold: '#CA8A04',
    goldBright: '#FACC15',
    navy: '#171717',
  },
  status: colors.status,
  members: colors.members,
  gradients: {
    ...colors.gradients,
    navyCard: ['#262626', '#0F0F0F'],
    navyHeader: ['#0A0A0A', '#1F1F1F'],
  },
  common: colors.common,
};

export const darkBlackColors: ColorsType = {
  navy: {
    950: '#000000',
    900: '#050505',
    850: '#0A0A0A',
    800: '#101010',
    700: '#171717',
    600: '#212121',
    500: '#2D2D2D',
  },
  gold: {
    ...colors.gold,
    pill: '#1A180E',
    tintedBg: '#121008',
    tintedBorder: 'rgba(234, 179, 8, 0.35)',
  },
  slate: darkColors.slate,
  surface: {
    background: '#000000', // True AMOLED Black
    screenLight: '#050505',
    card: '#121212', // Pure Dark Card
    cardNavy: '#0A0A0A',
    cardGoldTint: 'rgba(234, 179, 8, 0.08)',
    overlay: 'rgba(0, 0, 0, 0.92)',
    inputBg: '#141414',
    chipInactive: '#141414',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#D4D4D4',
    muted: '#A3A3A3',
    light: '#737373',
    white: '#FFFFFF',
    gold: '#FACC15',
    goldBright: '#FEF08A',
    navy: '#E5E5E5',
  },
  status: darkColors.status,
  members: colors.members,
  gradients: {
    ...colors.gradients,
    navyCard: ['#1C1C1C', '#0A0A0A'],
    navyHeader: ['#000000', '#141414'],
  },
  common: {
    ...darkColors.common,
    borderLight: '#262626',
    divider: '#262626',
  },
};

export type ColorThemeName = 'classic' | 'royalGreen' | 'purple' | 'red' | 'black';

export interface ColorThemeOption {
  id: ColorThemeName;
  name: string;
  tagline: string;
  accentColor: string;
  badgeBg: string;
  bgPreview: string;
  cardPreview: string;
}

export const COLOR_THEME_OPTIONS: ColorThemeOption[] = [
  {
    id: 'classic',
    name: 'Classic Gold',
    tagline: 'Navy & 24K Pure Gold',
    accentColor: '#EAB308',
    badgeBg: '#FFFBE6',
    bgPreview: '#0B1530',
    cardPreview: '#101B3B',
  },
  {
    id: 'royalGreen',
    name: 'Royal Green',
    tagline: 'Emerald & Jade Luxury',
    accentColor: '#10B981',
    badgeBg: '#ECFDF5',
    bgPreview: '#064E3B',
    cardPreview: '#047857',
  },
  {
    id: 'purple',
    name: 'Royal Purple',
    tagline: 'Imperial Aubergine & Amethyst',
    accentColor: '#8B5CF6',
    badgeBg: '#F3E8FF',
    bgPreview: '#24062B',
    cardPreview: '#3B0A45',
  },
  {
    id: 'red',
    name: 'Royal Ruby',
    tagline: 'Crimson & Red Gold',
    accentColor: '#EF4444',
    badgeBg: '#FEE2E2',
    bgPreview: '#450A0A',
    cardPreview: '#7F1D1D',
  },
  {
    id: 'black',
    name: 'Luxury Black',
    tagline: 'True AMOLED Obsidian & Gold',
    accentColor: '#FACC15',
    badgeBg: '#1E1E1E',
    bgPreview: '#000000',
    cardPreview: '#121212',
  },
];

export const themeColorPalettes: Record<
  ColorThemeName,
  { light: ColorsType; dark: ColorsType }
> = {
  classic: { light: colors, dark: darkColors },
  royalGreen: { light: royalGreenColors, dark: darkRoyalGreenColors },
  purple: { light: purpleColors, dark: darkPurpleColors },
  red: { light: redColors, dark: darkRedColors },
  black: { light: blackColors, dark: darkBlackColors },
};

export const color = {
  ...colors,
  brand: brandSpectrum,
  tabBar: tabBarNavColors,
  wine: wineSpectrum,
  gold: warmGoldSpectrum,
};

export const imperialColors = {
  surface: '#FAF9F5',
  surfaceDim: '#DBDCD6',
  surfaceBright: '#FAF9F5',
  surfaceContainerLowest: '#FFFFFF',
  surfaceContainerLow: '#e3e3e3',
  surfaceContainer: '#EFEEEA',
  surfaceContainerHigh: '#E9E8E4',
  surfaceContainerHighest: '#E3E2DF',
  onSurface: '#1B1C1A',
  onSurfaceVariant: '#514349',
  inverseSurface: '#2F312E',
  inverseOnSurface: '#F2F1ED',
  outline: '#837379',
  outlineVariant: '#D5C2C8',
  primary: '#0C0006',
  primaryContainer: '#3B0728',
  primaryDark: '#240019',
  primaryDeep: '#160010',
  onPrimary: '#FFFFFF',
  onPrimaryContainer: '#B66F93',
  primaryFixed: '#FFD8E8',
  primaryFixedDim: '#FFAFD6',
  onPrimaryFixed: '#390526',
  onPrimaryFixedVariant: '#6E3253',
  secondary: '#735C00',
  secondaryContainer: '#FED65B',
  onSecondary: '#FFFFFF',
  onSecondaryContainer: '#745C00',
  secondaryFixed: '#FFE088',
  secondaryFixedDim: '#E9C349',
  onSecondaryFixed: '#241A00',
  onSecondaryFixedVariant: '#574500',
  goldBullion: '#D4AF37',
  goldSpark: '#F59E0B',
  goldDark: '#B45309',
  success: '#15803D',
  successContainer: '#ECFDF5',
  warning: '#D97706',
  warningContainer: '#FEF3C7',
  error: '#BA1A1A',
  errorContainer: '#FFDAD6',
} as const;

export const imperialGradients = {
  heroCard: ['#3B0728', '#240019', '#160010'] as const,
  goldSparkline: ['#FFAFD6', '#FFE088', '#FED65B'] as const,
  goldProgressBar: ['#FFE088', '#FED65B', '#735C00'] as const,
  presetCardSelected: ['#FFFFFF', '#FFF7E6'] as const,
  vaultBanner: ['#3B0728', '#2D1900'] as const,
};

export const imperialShadows = {
  card: { elevation: 0, shadowOpacity: 0 },
  cardHover: { elevation: 0, shadowOpacity: 0 },
  heroBanner: { elevation: 0, shadowOpacity: 0 },
  buttonPrimary: { elevation: 0, shadowOpacity: 0 },
};

export default colors;


