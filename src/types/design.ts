/**
 * DigitGold - Design System Types
 */

import type { TextStyle } from 'react-native';

export type ColorsType = {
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
  tabBar?: {
    background: string;
    backgroundGradient: readonly string[];
    activePill: string;
    activePillGradient: readonly string[];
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
  };
};

export type RadiiType = {
  none: number;
  xxs: number;
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
  xxxl: number;
  card: number;
  sheet: number;
  full: number;
};


export type SpacingType = {
  none: number;
  xxs: number;
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
  xxxl: number;
  huge: number;
  giant: number;
  massive: number;
};

export type LayoutType = {
  screenPaddingHorizontal: number;
  screenPaddingVertical: number;
  cardPadding: number;
  headerHeight: number;
  bottomBarHeight: number;
  buttonHeight: number;
  buttonHeightSm: number;
  inputHeight: number;
  avatarSizeSm: number;
  avatarSizeMd: number;
  avatarSizeLg: number;
  avatarSizeXl: number;
  iconSizeSm: number;
  iconSizeMd: number;
  iconSizeLg: number;
  iconSizeXl: number;
  progressBarHeight: number;
  progressBarHeightSm: number;
  progressBarHeightLg: number;
};

export type TypographyType = Record<string, TextStyle>;
