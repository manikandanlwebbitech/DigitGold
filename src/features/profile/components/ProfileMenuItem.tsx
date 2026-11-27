/**
 * DigitGold - Profile Menu Item Component
 * Reusable list row matching reference layout: Rounded square icon, Title, Subtitle, optional Badge & Chevron
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Icon, IconName } from '../../../components/Icon';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';

export interface ProfileMenuItemProps {
  icon: IconName;
  title: string;
  subtitle: string;
  badge?: string;
  badgeType?: 'verified' | 'pending' | 'info';
  isDestructive?: boolean;
  onPress?: () => void;
}

export const ProfileMenuItem: React.FC<ProfileMenuItemProps> = ({
  icon,
  title,
  subtitle,
  badge,
  badgeType = 'verified',
  isDestructive = false,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={styles.itemContainer}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${subtitle}`}
    >
      {/* Icon inside rounded square container */}
      <View
        style={[
          styles.iconSquare,
          isDestructive && styles.destructiveIconSquare,
        ]}
      >
        <Icon
          name={icon}
          size={moderateScale(18)}
          color={isDestructive ? '#DC2626' : '#4A0E25'}
        />
      </View>

      {/* Middle Text Details */}
      <View style={styles.textContainer}>
        <Text
          style={[
            styles.titleText,
            isDestructive && styles.destructiveTitleText,
          ]}
          numberOfLines={1}
        >
          {title}
        </Text>
        <Text style={styles.subtitleText} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>

      {/* Right Accessories (Badge + Chevron) */}
      <View style={styles.rightContainer}>
        {badge ? (
          <View
            style={[
              styles.badgePill,
              badgeType === 'verified' && styles.badgeVerified,
              badgeType === 'pending' && styles.badgePending,
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                badgeType === 'verified' && styles.badgeTextVerified,
                badgeType === 'pending' && styles.badgeTextPending,
              ]}
            >
              {badge}
            </Text>
          </View>
        ) : null}

        <Icon
          name="chevronRight"
          size={moderateScale(16)}
          color={isDestructive ? '#DC2626' : '#94A3B8'}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: moderateScale(13),
    paddingHorizontal: moderateScale(12),
  },
  iconSquare: {
    width: moderateScale(42),
    height: moderateScale(42),
    borderRadius: moderateScale(12),
    backgroundColor: '#FAF5EC', // Light cream square
    borderWidth: 1,
    borderColor: '#F0E5D3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: moderateScale(12),
  },
  destructiveIconSquare: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FEE2E2',
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  titleText: {
    fontSize: responsiveFontSize(14.5),
    fontWeight: '800',
    color: '#35101F', // Bold dark wine
    letterSpacing: -0.2,
    marginBottom: moderateScale(2),
  },
  destructiveTitleText: {
    color: '#DC2626',
  },
  subtitleText: {
    fontSize: responsiveFontSize(11.5),
    color: '#64748B',
    fontWeight: '500',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
    marginLeft: moderateScale(8),
  },
  badgePill: {
    paddingHorizontal: moderateScale(9),
    paddingVertical: moderateScale(3),
    borderRadius: moderateScale(10),
  },
  badgeVerified: {
    backgroundColor: '#ECFDF5', // Light emerald green
    borderWidth: 0.5,
    borderColor: '#A7F3D0',
  },
  badgePending: {
    backgroundColor: '#FFFBEB',
    borderWidth: 0.5,
    borderColor: '#FDE68A',
  },
  badgeText: {
    fontSize: responsiveFontSize(10.5),
    fontWeight: '700',
  },
  badgeTextVerified: {
    color: '#059669',
  },
  badgeTextPending: {
    color: '#D97706',
  },
});
