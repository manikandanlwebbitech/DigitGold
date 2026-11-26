/**
 * DigitGold - Onboarding Top Bar Component
 * Displays Golden Ring Logo on the left and Skip button on the right
 */

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { moderateScale } from '../../../../utils/responsive';
import { onbondingStyles } from '../../styles/onbonding.styles';

export interface OnboardingTopBarProps {
  topInset: number;
  onSkip: () => void;
}

export const OnboardingTopBar: React.FC<OnboardingTopBarProps> = ({
  topInset,
  onSkip,
}) => {
  return (
    <View
      style={[
        onbondingStyles.topHeaderOverlay,
        { paddingTop: topInset > 0 ? topInset + 10 : 20 },
      ]}
    >
      {/* Golden Ring Logo */}
      <View style={onbondingStyles.ringLogoCircle}>
        <Svg
          width={moderateScale(20)}
          height={moderateScale(20)}
          viewBox="0 0 24 24"
        >
          <Circle
            cx="12"
            cy="12"
            r="8"
            stroke="#FED65B"
            strokeWidth={2.2}
            fill="none"
          />
          <Circle cx="12" cy="7" r="2" fill="#FFFFFF" />
        </Svg>
      </View>

      {/* Skip Button */}
      <TouchableOpacity
        testID="onboarding-skip-btn"
        style={onbondingStyles.skipButton}
        onPress={onSkip}
        activeOpacity={0.75}
        accessibilityLabel="Skip onboarding"
      >
        <Text style={onbondingStyles.skipText}>Skip</Text>
      </TouchableOpacity>
    </View>
  );
};
