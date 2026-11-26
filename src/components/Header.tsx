/**
 * DigitGold - Global Navigation Header Component (Clean & Responsive)
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { spacing } from '../designs/spacing';
import { radii } from '../designs/radii';
import { Icon } from './Icon';
import { moderateScale, responsiveFontSize } from '../utils/responsive';
import type { HeaderProps } from '../types/components';

export const headerStyles = StyleSheet.create({
  // Base Bar
  base: {
    minHeight: moderateScale(54),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    backgroundColor: 'transparent',
    borderBottomWidth: 0,
    zIndex: 10,
  },

  // Transparent Header
  transparent: {
    backgroundColor: 'transparent',
    borderBottomWidth: 0,
  },

  // Dark Navy Header (Home, Festival, Profile)
  navyHeader: {
    backgroundColor: colors.navy[950],
    borderBottomWidth: 0,
    paddingTop: spacing.xs,
    paddingBottom: spacing.lg,
    borderBottomLeftRadius: radii.sheet,
    borderBottomRightRadius: radii.sheet,
  },

  // Left action / Back button for dark backgrounds (Translucent Glass Pill)
  actionButtonDark: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.22)',
  },

  // Left action / Back button for light backgrounds
  actionButtonLight: {
    width: moderateScale(38),
    height: moderateScale(38),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },

  actionSpacer: {
    width: moderateScale(38),
    height: moderateScale(38),
  },

  // Title Container
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
  title: {
    fontSize: responsiveFontSize(18),
    fontWeight: '800',
    color: '#3A0D1E',
    letterSpacing: -0.2,
    textAlign: 'center',
  },
  titleNavy: {
    fontSize: responsiveFontSize(16),
    fontWeight: '700',
    color: colors.common.white,
    letterSpacing: -0.2,
    textAlign: 'center',
  },

  // Brand Header specific (Home Dashboard top)
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  brandLogo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandText: {
    fontSize: responsiveFontSize(18),
    fontWeight: '800',
    color: colors.gold[500],
    marginLeft: spacing.xs,
  },
  profileAvatar: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: radii.full,
    borderWidth: 2,
    borderColor: colors.gold[400],
  },

  // Subtitle
  subtitle: {
    fontSize: responsiveFontSize(12),
    color: colors.slate[400],
  },
  subtitleNavy: {
    fontSize: responsiveFontSize(12),
    color: 'rgba(255, 255, 255, 0.7)',
  },
});



export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  onBackPress,
  rightIcon,
  onRightPress,
  variant = 'light',
  dark = false,
  style,
}) => {
  const isNavy = variant === 'navy';
  const isTransparent = variant === 'transparent';
  const isDarkSurface = isNavy || dark;

  const iconColor = isDarkSurface ? colors.common.white : '#3A0D1E';

  return (
    <View
      style={[
        headerStyles.base,
        isNavy && headerStyles.navyHeader,
        isTransparent && headerStyles.transparent,
        style,
      ]}
    >
      {/* Left Back Action */}
      {showBack ? (
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={onBackPress}
          activeOpacity={0.7}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          style={isDarkSurface ? headerStyles.actionButtonDark : headerStyles.actionButtonLight}
        >
          <Icon name="back" size={moderateScale(20)} color={iconColor} />
        </TouchableOpacity>
      ) : (
        <View style={headerStyles.actionSpacer} />
      )}

      {/* Center Title & Subtitle */}
      <View style={headerStyles.titleContainer}>
        {title && (
          <Text
            numberOfLines={1}
            style={isDarkSurface ? headerStyles.titleNavy : headerStyles.title}
          >
            {title}
          </Text>
        )}
        {subtitle && (
          <Text
            numberOfLines={1}
            style={{
              fontSize: moderateScale(11),
              color: isDarkSurface ? colors.slate[300] : colors.slate[500],
              marginTop: 2,
            }}
          >
            {subtitle}
          </Text>
        )}
      </View>

      {/* Right Action */}
      {rightIcon ? (
        <TouchableOpacity
          accessibilityRole="button"
          onPress={onRightPress}
          activeOpacity={0.7}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          style={isDarkSurface ? headerStyles.actionButtonDark : headerStyles.actionButtonLight}
        >
          <Icon name={rightIcon} size={moderateScale(20)} color={iconColor} />
        </TouchableOpacity>
      ) : (
        <View style={headerStyles.actionSpacer} />
      )}
    </View>
  );
};
