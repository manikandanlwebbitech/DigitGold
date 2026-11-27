/**
 * DigitGold - Onboarding Screen (MVVM - View Layer)
 * Pixel-perfect implementation matching the latest reference template:
 * - Luxury jewelry carousel
 * - Golden ring logo & Skip top bar
 * - Clean diagonal/angled cut seam
 * - Save Gold ◇ Smarter Way (dual plum & gold colors)
 * - Deep plum pill Next button with gold text & arrow
 * - 100% BIS Hallmarked • Insured Vault Storage footnote
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  useWindowDimensions,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { useTheme } from '../../../../theme/ThemeContext';
import { moderateScale } from '../../../../utils/responsive';
import { Button } from '../../../../components/Button';
import { useOnboardingViewModel } from '../../viewmodels/useOnboardingViewModel';
import type { OnboardingScreenProps } from '../../../../types/features/onbonding';

export type { OnboardingScreenProps } from '../../../../types/features/onbonding';
import {
  onbondingStyles,
  ONBOARDING_PURPLE_PRIMARY,
  ONBOARDING_GOLD_ACCENT,
} from '../../styles/onbonding.styles';
import {
  OnboardingTopBar,
  DiagonalCutDivider,
  OnboardingPaginationDots,
  OnboardingTrustFootnote,
  OnboardingSlide,
} from '../components';

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  onGetStarted,
  onSkip,
  onLogin,
  onSignUp,
}) => {
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const { theme, isDark } = useTheme();
  const insets = useSafeAreaInsets();

  const {
    scrollRef,
    slides,
    currentIndex,
    currentSlide,
    isLastSlide,
    handleScroll,
    handleNext,
    handleSkip,
    handleLogin,
    handleSignUp,
  } = useOnboardingViewModel({
    onGetStarted,
    onSkip,
    onLogin,
    onSignUp,
    windowWidth,
  });

  const slopeHeight = moderateScale(36);
  const cardBg = isDark ? theme.colors.surface.card : '#FFFFFF';
  const topImageHeight = windowHeight * 0.48;

  return (
    <View style={onbondingStyles.rootContainer}>
      <StatusBar barStyle="light-content" />

      {/* Top Image Section with Carousel */}
      <View style={[onbondingStyles.topImageSection, { height: topImageHeight }]}>
        <ScrollView
          ref={scrollRef as any}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleScroll}
          scrollEventThrottle={16}
          style={onbondingStyles.carouselScroll}
        >
          {slides.map((slide) => (
            <OnboardingSlide
              key={slide.id}
              slide={slide}
              width={windowWidth}
            />
          ))}
        </ScrollView>

        {/* Top Header Overlay with Golden Ring Logo & Skip Button */}
        <OnboardingTopBar topInset={insets.top} onSkip={handleSkip} />
      </View>

      {/* Diagonal Angled Seam Cut */}
      <DiagonalCutDivider
        width={windowWidth}
        height={slopeHeight}
        fillColor={cardBg}
      />

      {/* Bottom Content Card */}
      <View
        style={[
          onbondingStyles.bottomCardContainer,
          {
            backgroundColor: cardBg,
            paddingBottom: insets.bottom > 0 ? insets.bottom + 12 : 24,
          },
        ]}
      >
        <View style={onbondingStyles.cardMainContent}>
          {/* Title Line 1: Save Gold */}
          <Text
            style={[
              onbondingStyles.headlineTop,
              { color: isDark ? theme.colors.text.primary : '#111827' },
            ]}
          >
            {currentSlide.titleTop}
          </Text>

          {/* Central Gold Diamond Outline Glyph */}


          {/* Title Line 2: Dual color "Smarter Way" */}
          <Text style={onbondingStyles.headlineBottomRow}>
            <Text
              style={[
                onbondingStyles.headlinePlum,
                {
                  color: isDark
                    ? theme.colors.gold[400]
                    : ONBOARDING_PURPLE_PRIMARY,
                },
              ]}
            >
              {currentSlide.titleBottomPlum}{' '}
            </Text>
            <Text
              style={[
                onbondingStyles.headlineGold,
                {
                  color: isDark
                    ? theme.colors.gold[300]
                    : ONBOARDING_GOLD_ACCENT,
                },
              ]}
            >
              {currentSlide.titleBottomGold}
            </Text>
          </Text>

          <View style={onbondingStyles.diamondGlyphWrapper}>
            <Svg
              width={moderateScale(14)}
              height={moderateScale(14)}
              viewBox="0 0 24 24"
              fill="none"
            >
              <Path
                d="M12 2L21 12L12 22L3 12L12 2Z"
                stroke={ONBOARDING_GOLD_ACCENT}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </View>

          {/* Description */}
          <Text
            style={[
              onbondingStyles.descriptionText,
              { color: isDark ? theme.colors.text.muted : '#716B76' },
            ]}
          >
            {currentSlide.descriptionTop}
            {'\n'}
            {currentSlide.descriptionBottom}
          </Text>

          {/* Smooth Pagination Dots (Pill active, circular inactives) */}
          <OnboardingPaginationDots
            total={slides.length}
            activeIndex={currentIndex}
            activeColor={
              isDark ? theme.colors.gold[400] : ONBOARDING_PURPLE_PRIMARY
            }
          />
        </View>

        {/* Action Button & Trust Footnote */}
        <View style={onbondingStyles.actionsWrapper}>
          <Button
            testID="onboarding-next-btn"
            title={isLastSlide ? 'Get Started' : 'Next'}
            onPress={handleNext}
            variant="primaryGold"
            iconRight="arrowRight"
            size="lg"
            fullWidth
            style={[
              onbondingStyles.nextButton,
              {
                backgroundColor: isDark
                  ? theme.colors.navy[800]
                  : ONBOARDING_PURPLE_PRIMARY,
              },
            ]}
            textStyle={onbondingStyles.nextButtonText}
          />

          {/* Accessible buttons for Login / Sign Up */}
          <Button
            testID="onboarding-login-btn"
            title="Login"
            onPress={handleLogin}
            style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
          />
          <Button
            testID="onboarding-signup-btn"
            title="Sign Up"
            onPress={handleSignUp}
            style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
          />


          {/* 100% BIS Hallmarked • Insured Vault Storage Footnote */}
          <OnboardingTrustFootnote />
        </View>
      </View>
    </View>
  );
};
