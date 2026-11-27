/**
 * DigitGold - Welcome / Auth Landing Screen (MVVM - View Layer)
 * Pixel-accurate implementation matching media_1795418794169_2823947e.jpg
 * - Top luxury ring on velvet box image with soft floral ambiance
 * - Smooth convex curved arch divider
 * - Save Gold & Smarter Way typography
 * - Central diamond gem glyph with divider rules
 * - "Login →" deep plum pill button
 * - "Sign Up" outline pill button
 */

import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Line, Polyline } from 'react-native-svg';
import { useTheme } from '../../../../theme/ThemeContext';
import { AppImages, backgroundImage } from '../../../../assets';
import { moderateScale } from '../../../../utils/responsive';
import { Button } from '../../../../components/Button';
import { useWelcomeViewModel } from '../../viewmodels/useWelcomeViewModel';
import type { WelcomeScreenProps } from '../../../../types/features/auth';

export type { WelcomeScreenProps } from '../../../../types/features/auth';
import { CurvedArchDivider } from '../components/CurvedArchDivider';
import {
  welcomeStyles,
  WELCOME_PRIMARY_PLUM,
} from '../styles/welcome.styles';

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onLogin,
  onSignUp,
  onBack,
}) => {
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const { theme, isDark } = useTheme();
  const insets = useSafeAreaInsets();

  const { content, handleLogin, handleSignUp } = useWelcomeViewModel({
    onLogin,
    onSignUp,
  });

  const topImageHeight = windowHeight * 0.49;
  const archHeight = moderateScale(34);
  const cardBg = isDark ? theme.colors.surface.card : '#FFFFFF';

  return (
    <View
      style={[
        welcomeStyles.rootContainer,
        { backgroundColor: 'transparent' },
      ]}
    >
      <Image
        source={backgroundImage}
        style={welcomeStyles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />
      <StatusBar barStyle="light-content" />

      {/* Top Image Section */}
      <View style={[welcomeStyles.topImageSection, { height: topImageHeight }]}>
        <Image
          source={AppImages.onboarding3}
          style={welcomeStyles.heroImage}
          resizeMode="cover"
        />
      </View>

      {/* Curved Convex Arch Divider */}
      <CurvedArchDivider
        width={windowWidth}
        height={archHeight}
        fillColor={cardBg}
      />

      {/* Bottom Content Sheet */}
      <View
        style={[
          welcomeStyles.bottomCardContainer,
          {
            backgroundColor: cardBg,
            paddingBottom: insets.bottom > 0 ? insets.bottom + 16 : 24,
          },
        ]}
      >
        <View style={welcomeStyles.cardMainContent}>
          {/* Main Title 1: Save Gold */}
          <Text
            style={[
              welcomeStyles.headlineTop,
              { color: isDark ? theme.colors.text.primary : '#1B0924' },
            ]}
          >
            {content.titleTop}
          </Text>

          {/* Main Title 2: Smarter Way */}
          <Text
            style={[
              welcomeStyles.headlineBottom,
              {
                color: isDark ? theme.colors.gold[400] : WELCOME_PRIMARY_PLUM,
              },
            ]}
          >
            {content.titleBottom}
          </Text>

          {/* Central Faceted Diamond Glyph with Lines */}
          <View style={welcomeStyles.diamondDividerRow}>
            <View
              style={[
                welcomeStyles.dividerLine,
                isDark && { backgroundColor: theme.colors.common.borderLight },
              ]}
            />
            <Svg
              width={moderateScale(20)}
              height={moderateScale(20)}
              viewBox="0 0 24 24"
              fill="none"
            >
              <Path
                d="M6 3 L18 3 L22 9 L12 21 L2 9 Z"
                stroke={isDark ? theme.colors.gold[400] : '#360527'}
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <Path
                d="M2 9 L22 9"
                stroke={isDark ? theme.colors.gold[400] : '#360527'}
                strokeWidth={1.4}
                strokeLinecap="round"
              />
              <Path
                d="M12 21 L8 9 L6 3"
                stroke={isDark ? theme.colors.gold[400] : '#360527'}
                strokeWidth={1.4}
              />
              <Path
                d="M12 21 L16 9 L18 3"
                stroke={isDark ? theme.colors.gold[400] : '#360527'}
                strokeWidth={1.4}
              />
              <Path
                d="M8 9 L12 3 L16 9"
                stroke={isDark ? theme.colors.gold[400] : '#360527'}
                strokeWidth={1.4}
              />
            </Svg>
            <View
              style={[
                welcomeStyles.dividerLine,
                isDark && { backgroundColor: theme.colors.common.borderLight },
              ]}
            />
          </View>

          {/* Description */}
          <Text
            style={[
              welcomeStyles.descriptionText,
              { color: isDark ? theme.colors.text.muted : '#716B76' },
            ]}
          >
            {content.descriptionTop}
            {'\n'}
            {content.descriptionBottom}
          </Text>
        </View>

        {/* Buttons Section */}
        <View style={welcomeStyles.buttonsWrapper}>
          {/* Primary Pill Button: Login -> */}
          <Button
            testID="welcome-login-btn"
            title={content.loginButtonText}
            onPress={handleLogin}
            variant="primaryGold"
            iconRight="arrowRight"
            size="lg"
            fullWidth
            style={[
              welcomeStyles.primaryPillButton,
              isDark && {
                backgroundColor: theme.colors.navy[800],
              },
            ]}
          />

          {/* Secondary Outline Pill Button: Sign Up */}
          <Button
            testID="welcome-signup-btn"
            title={content.signUpButtonText}
            onPress={handleSignUp}
            variant="outlineGold"
            size="lg"
            fullWidth
            style={[
              welcomeStyles.secondaryOutlineButton,
              isDark && {
                backgroundColor: 'transparent',
                borderColor: theme.colors.gold[400],
              },
            ]}
            textStyle={[
              welcomeStyles.secondaryButtonText,
              isDark && { color: theme.colors.gold[400] },
            ]}
          />
        </View>
      </View>
    </View>
  );
};
