/**
 * DigitGold - Onboarding Trust Footnote Component
 * "100% BIS Hallmarked • Insured Vault Storage" with gold shield icon
 */

import React from 'react';
import { View, Text } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale } from '../../../../utils/responsive';
import { onbondingStyles, ONBOARDING_GOLD_ACCENT } from '../../styles/onbonding.styles';

export const OnboardingTrustFootnote: React.FC = () => {
  return (
    <View style={onbondingStyles.trustFootnoteRow}>
      <Icon
        name="shield"
        size={moderateScale(13)}
        color={ONBOARDING_GOLD_ACCENT}
      />
      <Text style={onbondingStyles.trustFootnoteText}>
        100% BIS Hallmarked • Insured Vault Storage
      </Text>
    </View>
  );
};
