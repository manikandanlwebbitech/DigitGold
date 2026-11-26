/**
 * DigitGold - Physical Coins Info Pill Component
 */

import React from 'react';
import { View, Text } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale } from '../../../../utils/responsive';
import { imperialColors } from '../../../../designs/imperialTheme';
import { buyGoldStyles } from '../styles/buyGold.styles';

export const PhysicalCoinsInfoCard: React.FC = () => {
  return (
    <View style={buyGoldStyles.coinsInfoPill}>
      <View style={buyGoldStyles.coinIconCircle}>
        <Icon
          name="coin"
          size={moderateScale(22)}
          color={imperialColors.secondary}
        />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={buyGoldStyles.coinInfoTitle}>
          Convert to Physical Coins Anytime
        </Text>
        <Text style={buyGoldStyles.coinInfoSub}>
          Doorstep insured delivery starting from 0.5 gram.
        </Text>
      </View>
    </View>
  );
};
