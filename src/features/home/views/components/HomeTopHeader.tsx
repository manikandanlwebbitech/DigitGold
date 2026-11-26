/**
 * DigitGold - Home Top Header Component
 * Matches Image 2 UI with Hamburger Menu, Diamond Logo, DigitGold title, Notification Bell, and Avatar
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { color } from '../../../../designs';
import { colors, spacing, moderateScale, responsiveFontSize } from '../../../../theme';

export interface HomeTopHeaderProps {
  onMenuPress?: () => void;
  onNotificationPress?: () => void;
  onProfilePress?: () => void;
}

export const HomeTopHeader: React.FC<HomeTopHeaderProps> = ({
  onMenuPress,
  onNotificationPress,
  onProfilePress,
}) => {
  return (
    <View style={styles.headerBar}>
      {/* Left side: Hamburger Menu & DigitGold Brand */}
      <View style={styles.leftSection}>
        <View style={styles.brandContainer}>
          <View style={styles.diamondWrapper}>
            <Icon name="diamond" size={moderateScale(20)} color="#EAB308" />
          </View>
          <Text style={styles.brandTitle}>DigitGold</Text>
        </View>
      </View>

      {/* Right side: Bell with red dot & Profile Avatar */}
      <View style={styles.rightSection}>
        <TouchableOpacity
          style={styles.bellButton}
          onPress={onNotificationPress}
          activeOpacity={0.75}
          accessibilityLabel="Notifications"
        >
          <Icon name="bell" size={moderateScale(22)} color="#3A0D1E" />
          <View style={styles.notificationDot} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.avatarCircle}
          onPress={onProfilePress}
          activeOpacity={0.85}
          accessibilityLabel="User Profile"
        >
          <Text style={styles.avatarText}>M</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: moderateScale(10),
    paddingBottom: moderateScale(8),
    backgroundColor: 'transparent',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(12),
  },
  menuButton: {
    padding: moderateScale(4),
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
  },
  diamondWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandTitle: {
    fontSize: responsiveFontSize(20),
    fontWeight: '800',
    color: '#3A0D1E',
    letterSpacing: -0.3,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(12),
  },
  bellButton: {
    width: moderateScale(38),
    height: moderateScale(38),
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: moderateScale(6),
    right: moderateScale(7),
    width: moderateScale(8),
    height: moderateScale(8),
    borderRadius: moderateScale(4),
    backgroundColor: '#EF4444',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  avatarCircle: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
    backgroundColor: color.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: responsiveFontSize(14),
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
