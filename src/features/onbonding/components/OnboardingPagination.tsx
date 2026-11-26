/**
 * DigitGold - Onboarding Pagination Dots Component
 */

import React from 'react';
import { View } from 'react-native';
import { onbondingStyles } from '../styles/onbonding.styles';

export interface OnboardingPaginationProps {
  total: number;
  activeIndex: number;
}

export const OnboardingPagination: React.FC<OnboardingPaginationProps> = ({
  total,
  activeIndex,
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
              isActive ? onbondingStyles.dotActive : onbondingStyles.dotInactive,
            ]}
          />
        );
      })}
    </View>
  );
};
