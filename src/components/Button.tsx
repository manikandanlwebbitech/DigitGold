/**
 * DigitGold - Global Reusable Button Component
 * Lightly purple background with clean gold color text
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import type { ButtonVariant, ButtonSize, ButtonProps } from '../types/components';
import { Icon } from './Icon';
import { colors } from '../theme';
import { spacing } from '../designs/spacing';
import { moderateScale, responsiveFontSize } from '../utils/responsive';

export type { ButtonVariant, ButtonSize, ButtonProps };

export const BUTTON_PURPLE_BG = '#2E021F'; // Rich lightly purple / royal plum
export const BUTTON_GOLD_TEXT = '#FFE088'; // Clean radiant bullion gold
export const BUTTON_GOLD_ICON = '#FFE088';

export const buttonStyles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: moderateScale(26),
    paddingHorizontal: spacing.lg,
    minHeight: moderateScale(50),
  },

  // Primary Button: Lightly purple background with clean gold text
  primaryGold: {
    backgroundColor: BUTTON_PURPLE_BG,
    borderWidth: 0,
  },
  primaryGoldText: {
    color: BUTTON_GOLD_TEXT,
    fontSize: responsiveFontSize(15),
    fontWeight: '700',
    letterSpacing: 0.35,
  },

  // Explicit PurpleGold Variant
  purpleGold: {
    backgroundColor: '#35092B',
    borderWidth: 0,
  },
  purpleGoldText: {
    color: '#FED65B',
    fontSize: responsiveFontSize(15),
    fontWeight: '700',
    letterSpacing: 0.35,
  },

  // Navy / Deep Aubergine Button
  navy: {
    backgroundColor: '#1E0528',
    borderWidth: 0,
  },
  navyText: {
    color: BUTTON_GOLD_TEXT,
    fontSize: responsiveFontSize(15),
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  // Secondary Button: Light tinted purple background with plum text
  secondary: {
    backgroundColor: '#F7F3FA',
    borderWidth: 1.2,
    borderColor: '#E6DCED',
    elevation: 0,
    shadowOpacity: 0,
  },
  secondaryText: {
    color: BUTTON_PURPLE_BG,
    fontSize: responsiveFontSize(14),
    fontWeight: '600',
  },

  // Outline Gold / Purple Button
  outlineGold: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: BUTTON_PURPLE_BG,
    elevation: 0,
    shadowOpacity: 0,
  },
  outlineGoldText: {
    color: BUTTON_PURPLE_BG,
    fontSize: responsiveFontSize(15),
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  // Ghost Button
  ghost: {
    backgroundColor: 'transparent',
    paddingHorizontal: spacing.sm,
    minHeight: moderateScale(38),
    elevation: 0,
    shadowOpacity: 0,
  },
  ghostText: {
    color: BUTTON_GOLD_TEXT,
    fontSize: responsiveFontSize(13),
    fontWeight: '600',
  },

  // Sizes
  sm: {
    minHeight: moderateScale(38),
    paddingHorizontal: spacing.md,
    borderRadius: moderateScale(20),
  },
  smText: {
    fontSize: responsiveFontSize(13),
  },
  lg: {
    minHeight: moderateScale(56),
    paddingHorizontal: spacing.xl,
    borderRadius: moderateScale(28),
  },
  lgText: {
    fontSize: responsiveFontSize(16),
  },

  // State modifiers
  disabled: {
    opacity: 0.5,
  },
  fullWidth: {
    width: '100%',
  },

  // Content alignment
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sizeSm: {
    minHeight: moderateScale(36),
    paddingHorizontal: spacing.md,
    borderRadius: moderateScale(18),
  },
  sizeLg: {
    minHeight: moderateScale(54),
    paddingHorizontal: spacing.xl,
    borderRadius: moderateScale(28),
  },
  sizeSmText: {
    fontSize: responsiveFontSize(13),
  },
  sizeLgText: {
    fontSize: responsiveFontSize(16),
  },
  iconLeft: {
    marginRight: spacing.xs,
  },
  iconRight: {
    marginLeft: spacing.xs,
  },
});

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primaryGold',
  size = 'md',
  iconLeft,
  iconRight,
  iconColor,
  testID,
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
  textStyle,
}) => {
  // Variant Style Resolver
  const getVariantStyle = () => {
    switch (variant) {
      case 'purpleGold':
        return buttonStyles.purpleGold;
      case 'navy':
        return buttonStyles.navy;
      case 'secondary':
        return buttonStyles.secondary;
      case 'outlineGold':
        return buttonStyles.outlineGold;
      case 'ghost':
        return buttonStyles.ghost;
      case 'primaryGold':
      default:
        return buttonStyles.primaryGold;
    }
  };

  // Text Style Resolver
  const getTextStyle = () => {
    switch (variant) {
      case 'purpleGold':
        return buttonStyles.purpleGoldText;
      case 'navy':
        return buttonStyles.navyText;
      case 'secondary':
        return buttonStyles.secondaryText;
      case 'outlineGold':
        return buttonStyles.outlineGoldText;
      case 'ghost':
        return buttonStyles.ghostText;
      case 'primaryGold':
      default:
        return buttonStyles.primaryGoldText;
    }
  };

  // Icon Color: clean gold by default for primary & purple variants
  const getIconColor = () => {
    if (iconColor) return iconColor;
    switch (variant) {
      case 'secondary':
      case 'outlineGold':
        return BUTTON_PURPLE_BG;
      case 'ghost':
      case 'navy':
      case 'purpleGold':
      case 'primaryGold':
      default:
        return BUTTON_GOLD_ICON;
    }
  };

  const isSmall = size === 'sm';
  const isLarge = size === 'lg';

  return (
    <TouchableOpacity
      testID={testID}
      activeOpacity={0.88}
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityState={{ disabled: disabled || loading }}
      style={[
        buttonStyles.base,
        getVariantStyle(),
        isSmall && buttonStyles.sizeSm,
        isLarge && buttonStyles.sizeLg,
        fullWidth && buttonStyles.fullWidth,
        (disabled || loading) && buttonStyles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={getIconColor()} size="small" />
      ) : (
        <>
          {iconLeft && (
            <Icon
              name={iconLeft}
              size={isSmall ? 16 : 18}
              color={getIconColor()}
            />
          )}
          <Text
            style={[
              getTextStyle(),
              isSmall && buttonStyles.sizeSmText,
              isLarge && buttonStyles.sizeLgText,
              iconLeft ? buttonStyles.iconRight : undefined,
              iconRight ? buttonStyles.iconLeft : undefined,
              textStyle,
            ]}
          >
            {title}
          </Text>
          {iconRight && (
            <Icon
              name={iconRight}
              size={isSmall ? 16 : 18}
              color={getIconColor()}
            />
          )}
        </>
      )}
    </TouchableOpacity>
  );
};
