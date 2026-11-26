/**
 * DigitGold - Onboarding Slide Image Component
 */

import React from 'react';
import { View, Image } from 'react-native';
import { onbondingStyles } from '../../styles/onbonding.styles';
import type { OnboardingSlideItem } from '../../models/onboarding.model';

export interface OnboardingSlideProps {
  slide: OnboardingSlideItem;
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
