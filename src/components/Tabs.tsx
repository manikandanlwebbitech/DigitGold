/**
 * DigitGold - Global Tabs & Segmented Control Components
 */

import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { spacing } from '../designs/spacing';
import { radii } from '../designs/radii';
import { moderateScale, responsiveFontSize } from '../utils/responsive';
import type { SegmentedControlProps, FilterPillBarProps } from '../types/components';

export const tabsStyles = StyleSheet.create({
  // Segmented Pill Container (Light background)
  segmentedLight: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.slate[100],
    padding: moderateScale(4),
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: colors.slate[200],
    width: '100%',
  },
  segmentedLightItem: {
    flex: 1,
    paddingVertical: moderateScale(8),
    paddingHorizontal: spacing.sm,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: moderateScale(36),
  },
  segmentedLightItemActive: {
    backgroundColor: colors.common.white,
  },
  segmentedLightItemText: {
    fontSize: responsiveFontSize(12),
    fontWeight: '600',
    color: colors.slate[600],
    textAlign: 'center',
  },
  segmentedLightItemTextActive: {
    fontWeight: '700',
    color: colors.slate[900],
  },

  // Dark Segmented Pill (SIP Frequency: Daily/Weekly/Monthly)
  segmentedDark: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1b253b',
    padding: moderateScale(4),
    borderRadius: radii.full,
    width: '100%',
  },
  segmentedDarkItem: {
    flex: 1,
    paddingVertical: moderateScale(8),
    paddingHorizontal: spacing.xs,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: moderateScale(36),
  },
  segmentedDarkItemActive: {
    backgroundColor: colors.gold[500],
  },
  segmentedDarkItemText: {
    fontSize: responsiveFontSize(12),
    fontWeight: '600',
    color: colors.slate[300],
    textAlign: 'center',
  },
  segmentedDarkItemTextActive: {
    fontWeight: '800',
    color: colors.navy[950],
  },

  // Filter Pills Horizontal Row
  filterPillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  filterPill: {
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(8),
    borderRadius: radii.full,
    backgroundColor: colors.surface.card,
    borderWidth: 1,
    borderColor: colors.slate[200],
    minHeight: moderateScale(34),
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterPillActive: {
    backgroundColor: colors.navy[950],
    borderColor: colors.navy[950],
  },
  filterPillText: {
    fontSize: responsiveFontSize(12),
    fontWeight: '500',
    color: colors.slate[600],
  },
  filterPillTextActive: {
    fontWeight: '700',
    color: colors.common.white,
  },
});

// 1. Segmented Control (Light style: e.g. Buy in Rupees vs Buy in Grams)


export function SegmentedControl<T extends string>({
  options,
  selectedValue,
  onSelect,
  style,
}: SegmentedControlProps<T>) {
  return (
    <View style={[tabsStyles.segmentedLight, style]}>
      {options.map((opt) => {
        const isActive = opt.value === selectedValue;
        return (
          <TouchableOpacity
            key={opt.value}
            activeOpacity={0.85}
            onPress={() => onSelect(opt.value)}
            style={[
              tabsStyles.segmentedLightItem,
              isActive && tabsStyles.segmentedLightItemActive,
            ]}
          >
            <Text
              style={[
                tabsStyles.segmentedLightItemText,
                isActive && tabsStyles.segmentedLightItemTextActive,
              ]}
            >
              {opt.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// 2. Dark Segmented Control (SIP Frequency: Daily, Weekly, Monthly)
export function DarkSegmentedControl<T extends string>({
  options,
  selectedValue,
  onSelect,
  style,
}: SegmentedControlProps<T>) {
  return (
    <View style={[tabsStyles.segmentedDark, style]}>
      {options.map((opt) => {
        const isActive = opt.value === selectedValue;
        return (
          <TouchableOpacity
            key={opt.value}
            activeOpacity={0.85}
            onPress={() => onSelect(opt.value)}
            style={[
              tabsStyles.segmentedDarkItem,
              isActive && tabsStyles.segmentedDarkItemActive,
            ]}
          >
            <Text
              style={[
                tabsStyles.segmentedDarkItemText,
                isActive && tabsStyles.segmentedDarkItemTextActive,
              ]}
            >
              {opt.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// 3. Filter Pill Bar (All, Active, Completed, etc.)


export function FilterPillBar<T extends string>({
  options,
  selectedValue,
  onSelect,
  style,
}: FilterPillBarProps<T>) {
  return (
    <ScrollView
      horizontal
      nestedScrollEnabled={true}
      keyboardShouldPersistTaps="handled"
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[tabsStyles.filterPillRow, style]}
    >
      {options.map((opt) => {
        const isActive = opt.value === selectedValue;
        return (
          <TouchableOpacity
            key={opt.value}
            activeOpacity={0.8}
            onPress={() => onSelect(opt.value)}
            style={[
              tabsStyles.filterPill,
              isActive && tabsStyles.filterPillActive,
            ]}
          >
            <Text
              style={[
                tabsStyles.filterPillText,
                isActive && tabsStyles.filterPillTextActive,
              ]}
            >
              {opt.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
