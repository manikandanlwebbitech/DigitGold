/**
 * DigitGold - Component Prop Types
 */

import type { ReactNode } from 'react';
import type {
  ImageSourcePropType,
  ViewStyle,
  TextStyle,
  StyleProp,
  TextInputProps as RNTextInputProps,
} from 'react-native';

export type IconName =
  | 'home'
  | 'goals'
  | 'family'
  | 'history'
  | 'profile'
  | 'bell'
  | 'back'
  | 'forward'
  | 'chevronRight'
  | 'chevronDown'
  | 'chevronUp'
  | 'plus'
  | 'minus'
  | 'calendar'
  | 'rupee'
  | 'shield'
  | 'check'
  | 'info'
  | 'settings'
  | 'ring'
  | 'sparkle'
  | 'trendingUp'
  | 'diya'
  | 'goldBars'
  | 'lock'
  | 'more'
  | 'share'
  | 'edit'
  | 'target'
  | 'education'
  | 'homeOutline'
  | 'car'
  | 'gift'
  | 'logout'
  | 'user'
  | 'bank'
  | 'certificate'
  | 'help'
  | 'checkCircle'
  | 'document'
  | 'sun'
  | 'moon'
  | 'phone'
  | 'close'
  | 'diamond'
  | 'sync'
  | 'refresh'
  | 'bolt'
  | 'tune'
  | 'repeat'
  | 'eventRepeat'
  | 'coin'
  | 'paid'
  | 'verified'
  | 'arrowRight'
  | 'swap'
  | 'star'
  | 'stars'
  | 'cart'
  | 'buy'
  | 'shoppingCart'
  | 'plans'
  | 'calendarPlans'
  | 'orders'
  | 'package'
  | 'box'
  | 'menu'
  | 'barChart'
  | 'chart'
  | 'camera'
  | 'creditCard'
  | 'upload'
  | 'fileText'
  | 'mail'
  | 'eye'
  | 'eyeOff';

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

export type AvatarSize = 'sm' | 'md' | 'lg' | 'goldRing';

export interface AvatarProps {
  source?: ImageSourcePropType | { uri: string };
  name?: string;
  size?: AvatarSize;
  style?: StyleProp<ViewStyle>;
}

export interface TrendBadgeProps {
  value: string;
  isPositive?: boolean;
  style?: StyleProp<ViewStyle>;
}

export interface LivePillProps {
  rateText: string;
  style?: StyleProp<ViewStyle>;
}

export interface VerifiedBadgeProps {
  label?: string;
  style?: StyleProp<ViewStyle>;
}

export interface QuickChipProps {
  label: string;
  active?: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}

export type TabKey = 'home' | 'buy' | 'plans' | 'orders' | 'profile' | 'schemes' | 'family' | 'history';

export interface NavTabItem {
  key: TabKey;
  label: string;
  icon: IconName;
}

export interface BottomNavBarProps {
  activeTab: TabKey;
  onTabPress: (tab: TabKey) => void;
  style?: StyleProp<ViewStyle>;
}

export type ButtonVariant = 'primaryGold' | 'navy' | 'secondary' | 'outlineGold' | 'ghost' | 'purpleGold';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconLeft?: IconName;
  iconRight?: IconName;
  iconColor?: string;
  testID?: string;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export type CardVariant = 'base' | 'navyGold' | 'goldTinted' | 'amberSoft';

export interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export interface HeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBackPress?: () => void;
  rightIcon?: IconName;
  onRightPress?: () => void;
  variant?: 'light' | 'navy' | 'transparent';
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
}

export interface AmountInputProps {
  value: string;
  onChangeText: (text: string) => void;
  prefix?: string;
  suffix?: string;
  placeholder?: string;
  editable?: boolean;
  style?: StyleProp<ViewStyle>;
}

export interface FormInputProps extends RNTextInputProps {
  label?: string;
  helperText?: string;
  errorText?: string;
  containerStyle?: StyleProp<ViewStyle>;
}

export interface StepperProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  step?: number;
  min?: number;
  max?: number;
  formatter?: (val: number) => string;
}

export interface LivePriceTickerProps {
  pricePerGram?: number;
  percentageChange?: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export interface GoldBalanceMetricProps {
  grams: number;
  inrValue: number;
  style?: StyleProp<ViewStyle>;
}

export interface ProgressBarProps {
  progress: number;
  title?: string;
  showPercentage?: boolean;
  valueLabel?: string;
  totalLabel?: string;
  variant?: 'default' | 'amber' | 'darkAmber';
  height?: number;
  fillColor?: string;
  style?: StyleProp<ViewStyle>;
}

export interface SegmentedControlProps<T extends string> {
  options: { label: string; value: T }[];
  selectedValue: T;
  onSelect: (value: T) => void;
  style?: StyleProp<ViewStyle>;
}

export interface FilterPillBarProps<T extends string> {
  options: { label: string; value: T }[];
  selectedValue: T;
  onSelect: (value: T) => void;
  style?: StyleProp<ViewStyle>;
}
