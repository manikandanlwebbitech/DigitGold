/**
 * DigitGold - Profile & Settings Screen
 * Pixel-accurate implementation matching reference Image 1 with Luxury Dark Mode support
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Alert,
  Image,
  Modal,
  Switch,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../assets';
import { profileStyles } from '../styles/profile.styles';
import { useTheme } from '../../../theme/ThemeContext';
import { Icon, IconName } from '../../../components/Icon';
import { AppHeader } from '../../../components/AppHeader';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';
import { COLOR_THEME_OPTIONS, ColorThemeName } from '../../../designs/colors';
import type { ProfileSettingsScreenProps, SettingRowProps } from '../../../types/features/profile';

// Network photo representing Priya Sharma (fallback avatar handled gracefully)
const PRIYA_AVATAR_URI =
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&auto=format&fit=crop';

export const ProfileSettingsScreen: React.FC<ProfileSettingsScreenProps> = ({
  onBack,
  onNavigateToScreen,
  onLogout,
}) => {
  const insets = useSafeAreaInsets();
  const { theme, isDark, toggleTheme, colorTheme, setColorTheme } = useTheme();
  const [imageError, setImageError] = useState(false);
  const [showThemeModal, setShowThemeModal] = useState(false);

  const confirmLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out of your DigitGold account?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: onLogout || onBack,
        },
      ]
    );
  };

  const renderSettingRow = ({
    icon,
    title,
    badge,
    badgeType = 'default',
    showDivider = true,
    onPress,
  }: {
    icon: IconName;
    title: string;
    badge?: string;
    badgeType?: 'completed' | 'appearance' | 'default';
    showDivider?: boolean;
    onPress?: () => void;
  }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        style={[
          profileStyles.settingRow,
          {
            borderBottomColor: isDark
              ? theme.colors.common.borderLight
              : theme.colors.slate[100],
            borderBottomWidth: showDivider ? 1 : 0,
          },
        ]}
      >
        <View style={profileStyles.settingRowLeft}>
          <View
            style={[
              profileStyles.settingIconCircle,
              {
                backgroundColor: isDark
                  ? theme.colors.surface.inputBg
                  : theme.colors.slate[100],
              },
            ]}
          >
            <Icon
              name={icon}
              size={moderateScale(18)}
              color={isDark ? theme.colors.slate[600] : theme.colors.slate[700]}
            />
          </View>
          <Text
            style={[
              profileStyles.settingTitle,
              { color: theme.colors.text.primary },
            ]}
          >
            {title}
          </Text>
        </View>

        <View style={profileStyles.settingRight}>
          {badge && badgeType === 'completed' && (
            <View
              style={[
                profileStyles.completedBadge,
                {
                  backgroundColor: isDark
                    ? theme.colors.status.successBg
                    : '#DCFCE7',
                  borderColor: isDark
                    ? theme.colors.status.successBorder
                    : '#86EFAC',
                },
              ]}
            >
              <Text
                style={[
                  profileStyles.completedBadgeText,
                  {
                    color: isDark
                      ? theme.colors.status.success
                      : '#16A34A',
                  },
                ]}
              >
                {badge}
              </Text>
            </View>
          )}

          {badge && badgeType === 'appearance' && (
            <View
              style={[
                profileStyles.appearanceBadge,
                {
                  backgroundColor: isDark
                    ? theme.colors.surface.inputBg
                    : theme.colors.slate[100],
                  borderWidth: isDark ? 1 : 0,
                  borderColor: theme.colors.common.borderLight,
                },
              ]}
            >
              <Text
                style={[
                  profileStyles.appearanceBadgeText,
                  {
                    color: isDark
                      ? theme.colors.text.gold
                      : theme.colors.slate[500],
                  },
                ]}
              >
                {badge}
              </Text>
            </View>
          )}

          <Icon
            name="chevronRight"
            size={moderateScale(16)}
            color={isDark ? theme.colors.slate[500] : theme.colors.slate[400]}
          />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={profileStyles.rootContainer}>
      <Image
        source={backgroundImage}
        style={profileStyles.bgImage}
        resizeMode="cover"
      />
      <View
        style={[
          profileStyles.container,
          { backgroundColor: 'transparent' },
        ]}
      >
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

        {/* Top Header matching Home page style */}
        <View style={{ paddingTop: insets.top }}>
          <AppHeader
            title="Profile"
            showBack={true}
            onBack={onBack}
          />
        </View>

      <ScrollView
        style={{ flex: 1 }}
        nestedScrollEnabled
        showsVerticalScrollIndicator={false}
        bounces={true}
        overScrollMode="never"
        scrollEventThrottle={16}
        contentContainerStyle={[
          profileStyles.scrollContent,
          { paddingBottom: insets.bottom + moderateScale(100) },
        ]}
      >
        {/* User Avatar with Gold Ring Border and Details */}
        <View style={profileStyles.userSection}>
          <View
            style={[
              profileStyles.avatarRing,
              {
                borderColor: theme.colors.gold[500],
                backgroundColor: isDark
                  ? theme.colors.surface.card
                  : theme.colors.common.white,
              },
            ]}
          >
            <View
              style={[
                profileStyles.avatarInner,
                {
                  backgroundColor: isDark
                    ? theme.colors.gold.tintedBg
                    : theme.colors.gold[100],
                },
              ]}
            >
              {!imageError ? (
                <Image
                  source={{ uri: PRIYA_AVATAR_URI }}
                  style={profileStyles.avatarImage}
                  onError={() => setImageError(true)}
                />
              ) : (
                <Text
                  style={[
                    profileStyles.avatarInitials,
                    { color: theme.colors.gold[800] },
                  ]}
                >
                  PS
                </Text>
              )}
            </View>
          </View>

          <Text
            style={[
              profileStyles.userName,
              { color: theme.colors.text.primary },
            ]}
          >
            Priya Sharma
          </Text>
          <Text
            style={[
              profileStyles.userPhone,
              { color: theme.colors.text.muted },
            ]}
          >
            +91 98765 43210
          </Text>
        </View>

        {/* Gold Holding Card (Exact Reference Image 1) */}
        <View
          style={[
            profileStyles.goldHoldingCard,
            {
              backgroundColor: isDark
                ? theme.colors.surface.card
                : '#FFFDF7',
              borderColor: isDark
                ? theme.colors.gold.tintedBorder
                : '#FDE7BE',
            },
          ]}
        >
          <View style={profileStyles.goldHoldingLeft}>
            <View
              style={[
                profileStyles.goldHoldingIconBox,
                {
                  backgroundColor: isDark
                    ? theme.colors.gold.pill
                    : '#FEF3C7',
                },
              ]}
            >
              <Icon
                name="goldBars"
                size={moderateScale(19)}
                color={isDark ? theme.colors.gold[400] : '#D97706'}
              />
            </View>

            <View>
              <Text
                style={[
                  profileStyles.goldHoldingLabel,
                  { color: theme.colors.text.muted },
                ]}
              >
                GOLD HOLDING
              </Text>
              <View style={profileStyles.goldHoldingValueRow}>
                <Text
                  style={[
                    profileStyles.goldHoldingGrams,
                    { color: theme.colors.text.primary },
                  ]}
                >
                  2.450 g
                </Text>
                <Text
                  style={[
                    profileStyles.goldHoldingInr,
                    { color: theme.colors.text.muted },
                  ]}
                >
                  {' '}(≈ ₹24,780)
                </Text>
              </View>
            </View>
          </View>

          <View
            style={[
              profileStyles.goldTierBadge,
              {
                backgroundColor: isDark
                  ? theme.colors.gold.pill
                  : '#FEF3C7',
                borderColor: isDark
                  ? theme.colors.gold.tintedBorder
                  : '#FDE68A',
              },
            ]}
          >
            <Text
              style={[
                profileStyles.goldTierText,
                { color: isDark ? theme.colors.gold[300] : '#92400E' },
              ]}
            >
              {'Gold\nTier'}
            </Text>
          </View>
        </View>

        {/* Main Settings Card */}
        <View
          style={[
            profileStyles.settingsCard,
            {
              backgroundColor: theme.colors.surface.card,
              borderColor: isDark
                ? theme.colors.common.borderLight
                : theme.colors.slate[100],
            },
          ]}
        >
          {renderSettingRow({
            icon: 'user',
            title: 'My Account',
            onPress: () => {},
          })}

          {renderSettingRow({
            icon: 'document',
            title: 'KYC Verification',
            badge: 'Completed',
            badgeType: 'completed',
            onPress: () => {},
          })}

          {renderSettingRow({
            icon: 'bell',
            title: 'Notifications',
            onPress: () => {},
          })}

          {renderSettingRow({
            icon: 'shield',
            title: 'Security',
            onPress: () => {},
          })}

          {renderSettingRow({
            icon: isDark ? 'moon' : 'sun',
            title: 'App Appearance',
            badge: `${COLOR_THEME_OPTIONS.find((o) => o.id === colorTheme)?.name || 'Classic'} • ${isDark ? 'Dark' : 'Light'}`,
            badgeType: 'appearance',
            onPress: () => setShowThemeModal(true),
          })}

          {renderSettingRow({
            icon: 'sparkle',
            title: 'Replay Splash Screen',
            badge: 'Preview',
            badgeType: 'appearance',
            onPress: () => onNavigateToScreen?.('Flash'),
          })}

          {renderSettingRow({
            icon: 'education',
            title: 'Onboarding Walkthrough',
            badge: 'Preview',
            badgeType: 'appearance',
            onPress: () => onNavigateToScreen?.('Onboarding'),
          })}

          {renderSettingRow({
            icon: 'lock',
            title: 'Login / Auth Screen',
            badge: 'Preview',
            badgeType: 'appearance',
            onPress: () => onNavigateToScreen?.('Login'),
          })}

          {renderSettingRow({
            icon: 'help',
            title: 'Help & Support',
            onPress: () => {},
          })}

          {renderSettingRow({
            icon: 'info',
            title: 'About DigitGold',
            showDivider: false,
            onPress: () => {},
          })}
        </View>

        {/* Log Out Button */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={confirmLogout}
          style={[
            profileStyles.logoutButton,
            {
              backgroundColor: isDark ? '#261214' : '#FEF2F2',
              borderColor: isDark ? '#4C1D24' : '#FEE2E2',
            },
          ]}
        >
          <Icon name="logout" size={moderateScale(18)} color="#EF4444" />
          <Text style={profileStyles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* App Appearance & Theme Selection Modal */}
      <Modal
        visible={showThemeModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowThemeModal(false)}
      >
        <TouchableOpacity
          style={profileStyles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setShowThemeModal(false)}
        >
          <TouchableOpacity
            activeOpacity={1}
            style={[
              profileStyles.modalSheet,
              {
                backgroundColor: theme.colors.surface.card,
              },
            ]}
          >
            {/* Modal Header */}
            <View style={profileStyles.modalHeader}>
              <View>
                <Text
                  style={[
                    profileStyles.modalTitle,
                    { color: theme.colors.text.primary },
                  ]}
                >
                  App Appearance & Themes
                </Text>
                <Text style={profileStyles.modalSubtitle}>
                  Choose your luxury color palette & dark mode
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => setShowThemeModal(false)}
                style={profileStyles.modalCloseBtn}
                activeOpacity={0.7}
              >
                <Icon
                  name="close"
                  size={moderateScale(18)}
                  color={theme.colors.text.secondary}
                />
              </TouchableOpacity>
            </View>

            {/* Dark Mode Switch Card */}
            <View
              style={[
                profileStyles.darkModeCard,
                {
                  backgroundColor: isDark
                    ? theme.colors.navy[900]
                    : theme.colors.slate[50],
                  borderColor: isDark
                    ? theme.colors.common.borderLight
                    : theme.colors.slate[200],
                },
              ]}
            >
              <View style={profileStyles.darkModeLeft}>
                <View
                  style={[
                    profileStyles.darkModeIconBox,
                    {
                      backgroundColor: isDark ? '#2D0A40' : '#FEF3C7',
                    },
                  ]}
                >
                  <Icon
                    name={isDark ? 'moon' : 'sun'}
                    size={moderateScale(20)}
                    color={isDark ? '#C084FC' : '#D97706'}
                  />
                </View>
                <View>
                  <Text
                    style={[
                      profileStyles.darkModeTitle,
                      { color: theme.colors.text.primary },
                    ]}
                  >
                    Dark Mode
                  </Text>
                  <Text
                    style={[
                      profileStyles.darkModeDesc,
                      { color: theme.colors.text.muted },
                    ]}
                  >
                    {isDark ? 'Luxury dark interface enabled' : 'Clean light theme enabled'}
                  </Text>
                </View>
              </View>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{
                  false: '#CBD5E1',
                  true: theme.colors.gold[500],
                }}
                thumbColor="#FFFFFF"
              />
            </View>

            {/* Color Themes Section */}
            <Text
              style={[
                profileStyles.themeSectionHeader,
                { color: theme.colors.text.muted },
              ]}
            >
              CHOOSE COLOR PALETTE
            </Text>

            <ScrollView style={{ flex: 1 }} nestedScrollEnabled showsVerticalScrollIndicator={false}>
              {COLOR_THEME_OPTIONS.map((option) => {
                const isSelected = colorTheme === option.id;
                return (
                  <TouchableOpacity
                    key={option.id}
                    activeOpacity={0.8}
                    onPress={() => setColorTheme(option.id)}
                    style={[
                      profileStyles.themeCard,
                      {
                        backgroundColor: isDark
                          ? isSelected
                            ? theme.colors.navy[850]
                            : theme.colors.surface.card
                          : isSelected
                          ? option.badgeBg
                          : theme.colors.surface.card,
                        borderColor: isSelected
                          ? option.accentColor
                          : isDark
                          ? theme.colors.common.borderLight
                          : theme.colors.slate[200],
                      },
                    ]}
                  >
                    <View style={profileStyles.themeLeft}>
                      <View
                        style={[
                          profileStyles.themeSwatch,
                          { backgroundColor: option.accentColor },
                        ]}
                      >
                        <View
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: 5,
                            backgroundColor: option.bgPreview,
                          }}
                        />
                      </View>
                      <View>
                        <Text
                          style={[
                            profileStyles.themeName,
                            {
                              color: isSelected
                                ? option.accentColor
                                : theme.colors.text.primary,
                            },
                          ]}
                        >
                          {option.name}
                        </Text>
                        <Text
                          style={[
                            profileStyles.themeTagline,
                            { color: theme.colors.text.muted },
                          ]}
                        >
                          {option.tagline}
                        </Text>
                      </View>
                    </View>

                    {isSelected && (
                      <View
                        style={[
                          profileStyles.themeCheckCircle,
                          { backgroundColor: option.accentColor },
                        ]}
                      >
                        <Icon
                          name="check"
                          size={moderateScale(14)}
                          color="#FFFFFF"
                        />
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  </View>
);
};
