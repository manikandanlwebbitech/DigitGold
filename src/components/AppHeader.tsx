/**
 * DigitGold - Unified Global App Header Component
 * Provides clean, consistent top navigation across all screens matching Home page style:
 * - Transparent background over background silk image
 * - Left: Back arrow (wine color) + Screen Title (or Diamond + DigitGold on root screen)
 * - Right: Notification bell with red dot + User avatar 'M' (wine color)
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { Icon } from './Icon';
import { color } from '../designs/palettes';
import { spacing } from '../designs/spacing';
import { moderateScale, responsiveFontSize } from '../utils/responsive';

export interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  onBackPress?: () => void;
  onNotificationPress?: () => void;
  onProfilePress?: () => void;
  rightComponent?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  onBack,
  onBackPress,
  onNotificationPress,
  onProfilePress,
  rightComponent,
  style,
}) => {
  const handleBack = onBack || onBackPress;

  return (
    <View style={[styles.headerBar, style]}>
      {/* Left Section */}
      <View style={styles.leftSection}>
        {showBack ? (
          <View style={styles.backTitleRow}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleBack}
              activeOpacity={0.7}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Icon
                name="back"
                size={moderateScale(22)}
                color="#3A0D1E"
              />
            </TouchableOpacity>

            <View style={styles.titleWrapper}>
              <Text style={styles.screenTitle} numberOfLines={1}>
                {title}
              </Text>
              {subtitle ? (
                <Text style={styles.screenSubtitle} numberOfLines={1}>
                  {subtitle}
                </Text>
              ) : null}
            </View>
          </View>
        ) : (
          <View style={styles.brandContainer}>
            <View style={styles.diamondWrapper}>
              <Icon name="diamond" size={moderateScale(20)} color="#EAB308" />
            </View>
            <Text style={styles.brandTitle}>{title || 'DigitGold'}</Text>
          </View>
        )}
      </View>

      {/* Right Section */}
      <View style={styles.rightSection}>
        {rightComponent ? (
          rightComponent
        ) : (
          <>
            <TouchableOpacity
              style={styles.bellButton}
              onPress={onNotificationPress}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel="Notifications"
            >
              <Icon name="bell" size={moderateScale(22)} color="#3A0D1E" />
              <View style={styles.notificationDot} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.avatarCircle}
              onPress={onProfilePress}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel="User Profile"
            >
              <Text style={styles.avatarText}>M</Text>
            </TouchableOpacity>
          </>
        )}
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
    zIndex: 10,
  },
  leftSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: moderateScale(10),
  },
  backTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    paddingVertical: moderateScale(4),
    paddingRight: moderateScale(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  screenTitle: {
    fontSize: responsiveFontSize(19),
    fontWeight: '800',
    color: '#3A0D1E',
    letterSpacing: -0.3,
  },
  screenSubtitle: {
    fontSize: responsiveFontSize(11),
    fontWeight: '500',
    color: '#64748B',
    marginTop: 1,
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
    gap: moderateScale(10),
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

export default AppHeader;
