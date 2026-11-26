/**
 * DigitGold - Live Rate Sub Badge Component
 */

import React from 'react';
import { View, Text } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale } from '../../../../utils/responsive';
import { imperialColors } from '../../../../designs/imperialTheme';
import { goldSipStyles } from '../styles/goldSip.styles';

export interface LiveRateSubBadgeProps {
  rate: number;
}

export const LiveRateSubBadge: React.FC<LiveRateSubBadgeProps> = ({ rate }) => {
  return (
    <View style={goldSipStyles.livePriceRow}>
      <View style={goldSipStyles.livePill}>
        <View style={goldSipStyles.livePulseDot} />
        <Text style={goldSipStyles.livePillText}>
          Live 24K Gold: ₹{rate.toLocaleString('en-IN')}/g
        </Text>
      </View>

      <View style={goldSipStyles.pureTag}>
        <Icon
          name="check"
          size={moderateScale(14)}
          color={imperialColors.secondary}
        />
        <Text style={goldSipStyles.pureText}>99.9% Pure Certified</Text>
      </View>
    </View>
  );
};
