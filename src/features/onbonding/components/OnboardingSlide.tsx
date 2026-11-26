/**
 * DigitGold - Onboarding Individual Slide Component
 * Renders full-bleed luxury visual slide in the carousel
 */

import React from 'react';
import { View, Image } from 'react-native';
import { onbondingStyles } from '../styles/onbonding.styles';
import type { OnboardingSlideData } from '../../../types/features/onbonding';

export interface OnboardingSlideProps {
  slide: OnboardingSlideData;
  width?: number;
}

export const OnboardingSlide: React.FC<OnboardingSlideProps> = ({
  slide,
  width,
}) => {
  return (
    <View
      style={[
        onbondingStyles.slideImageWrapper,
        width !== undefined ? { width } : undefined,
      ]}
    >
      <Image
        source={slide.image}
        style={onbondingStyles.slideImage}
        resizeMode="cover"
      />
    </View>
  );
};
