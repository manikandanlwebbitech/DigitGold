/**
 * DigitGold - Global Mobile Bottom Navigation Bar (Responsive & Safe Area Aware)
 * Implements Luxury Wine & Warm Bullion Gold Tab Bar with Active Pill Indicator
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { color } from '../designs/palettes';
import { spacing } from '../designs/spacing';
import { Icon } from './Icon';
import { moderateScale, responsiveFontSize } from '../utils/responsive';
import type { TabKey, NavTabItem, BottomNavBarProps } from '../types/components';

export type { TabKey, NavTabItem, BottomNavBarProps };

export const bottomNavStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: color.tabBar.background,
    borderTopLeftRadius: moderateScale(24),
    borderTopRightRadius: moderateScale(24),
    borderTopWidth: 0,
    borderWidth: 0,
    borderColor: 'transparent',
    paddingHorizontal: spacing.xs,
    paddingTop: moderateScale(6),
    marginTop: 0,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: moderateScale(2),
    minHeight: moderateScale(48),
  },
  activePill: {
    backgroundColor: color.tabBar.activePill,
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(4),
    borderRadius: moderateScale(16),
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: moderateScale(62),
    borderWidth: 0,
    borderColor: 'transparent',
  },
  inactiveTab: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: moderateScale(3),
    borderWidth: 0,
    borderColor: 'transparent',
  },
  iconContainer: {
    width: moderateScale(22),
    height: moderateScale(22),
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: responsiveFontSize(11),
    fontWeight: '500',
    color: color.tabBar.inactiveText,
    marginTop: moderateScale(2.5),
    letterSpacing: 0.15,
  },
  tabLabelActive: {
    fontSize: responsiveFontSize(11),
    fontWeight: '800',
    color: color.tabBar.activeText,
    marginTop: moderateScale(1.5),
    letterSpacing: 0.15,
  },
});

export const DEFAULT_NAV_TABS: NavTabItem[] = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'buy', label: 'Buy', icon: 'cart' },
  { key: 'plans', label: 'Plans', icon: 'plans' },
  { key: 'orders', label: 'History', icon: 'orders' },
  { key: 'profile', label: 'Profile', icon: 'profile' },
];

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeTab,
  onTabPress,
  style,
}) => {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const bottomPadding = Math.max(insets.bottom, moderateScale(6));

  // Resolve dynamic tokens from theme or design palette
  const navColors = theme.colors.tabBar || color.tabBar;

  // Normalized active tab to support legacy tab keys (schemes -> plans, history -> orders)
  const normalizedActiveKey =
    activeTab === 'schemes' ? 'plans' : activeTab === 'history' ? 'orders' : activeTab;

  return (
    <View
      style={[
        bottomNavStyles.container,
        {
          backgroundColor: navColors.background,
          paddingBottom: bottomPadding,
          height: moderateScale(56) + bottomPadding,
        },
        style,
      ]}
    >
      {DEFAULT_NAV_TABS.map((tab) => {
        const isActive = tab.key === normalizedActiveKey;
        const iconColor = isActive ? navColors.activeIcon : navColors.inactiveIcon;
        const textColor = isActive ? navColors.activeText : navColors.inactiveText;

        return (
          <TouchableOpacity
            key={tab.key}
            testID={`tab-${tab.key}`}
            activeOpacity={0.8}
            onPress={() => onTabPress(tab.key)}
            style={bottomNavStyles.tabItem}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={tab.label}
          >
            {isActive ? (
              // Active State: Golden Rounded Pill Container
              <View
                style={[
                  bottomNavStyles.activePill,
                  { backgroundColor: navColors.activePill },
                ]}
              >
                <View style={bottomNavStyles.iconContainer}>
                  <Icon name={tab.icon} size={moderateScale(19)} color={iconColor} />
                </View>
                <Text
                  numberOfLines={1}
                  style={[
                    bottomNavStyles.tabLabelActive,
                    { color: textColor },
                  ]}
                >
                  {tab.label}
                </Text>
              </View>
            ) : (
              // Inactive State: Clean Icon + White Label
              <View style={bottomNavStyles.inactiveTab}>
                <View style={bottomNavStyles.iconContainer}>
                  <Icon name={tab.icon} size={moderateScale(21)} color={iconColor} />
                </View>
                <Text
                  numberOfLines={1}
                  style={[
                    bottomNavStyles.tabLabel,
                    { color: textColor },
                  ]}
                >
                  {tab.label}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
