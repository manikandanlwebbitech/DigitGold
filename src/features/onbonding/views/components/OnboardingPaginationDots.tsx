/**
 * DigitGold - Onboarding Pagination Dots Component
 */

import React from 'react';
import { View } from 'react-native';
import { onbondingStyles } from '../../styles/onbonding.styles';

export interface OnboardingPaginationDotsProps {
  total: number;
  activeIndex: number;
  activeColor?: string;
}

export const OnboardingPaginationDots: React.FC<OnboardingPaginationDotsProps> = ({
  total,
  activeIndex,
  activeColor,
}) => {
  return (
    <View style={onbondingStyles.paginationRow}>
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index === activeIndex;
        return (
          <View
            key={index}
            style={[
              onbondingStyles.dot,
              isActive
                ? [
                    onbondingStyles.dotActive,
                    activeColor ? { backgroundColor: activeColor } : undefined,
                  ]
                : onbondingStyles.dotInactive,
            ]}
          />
        );
      })}
    </View>
  );
};
