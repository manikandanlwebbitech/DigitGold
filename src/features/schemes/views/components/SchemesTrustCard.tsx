/**
 * DigitGold - Schemes Value Proposition Trust Card Component
 */

import React from 'react';
import { View, Text } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale } from '../../../../utils/responsive';
import { imperialColors } from '../../../../designs/imperialTheme';
import { schemesStyles } from '../styles/schemes.styles';

export const SchemesTrustCard: React.FC = () => {
  return (
    <View style={schemesStyles.trustCard}>
      <View style={schemesStyles.trustGlow} pointerEvents="none" />

      <View style={schemesStyles.trustCardContent}>
        <View style={schemesStyles.trustIconCircle}>
          <Icon
            name="verified"
            size={moderateScale(22)}
            color={imperialColors.secondaryFixed}
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={schemesStyles.trustTitle}>Why DigitGold Schemes?</Text>
          <Text style={schemesStyles.trustDescription}>
            Zero wastage on maturity + 100% BIS Hallmarked 916/999 certified gold
            with flexible door-step insured delivery or store redemption across
            250+ authorized partners.
          </Text>

          <View style={schemesStyles.trustPointsGrid}>
            <View style={schemesStyles.trustPointItem}>
              <Icon
                name="checkCircle"
                size={moderateScale(15)}
                color={imperialColors.secondaryFixed}
              />
              <Text style={schemesStyles.trustPointText}>
                0% Making Charges*
              </Text>
            </View>

            <View style={schemesStyles.trustPointItem}>
              <Icon
                name="shield"
                size={moderateScale(15)}
                color={imperialColors.secondaryFixed}
              />
              <Text style={schemesStyles.trustPointText}>
                100% Insured Vaults
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};
