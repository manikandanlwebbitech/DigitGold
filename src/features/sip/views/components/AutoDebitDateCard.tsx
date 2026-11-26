/**
 * DigitGold - Auto Debit Date Selector Component
 */

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale } from '../../../../utils/responsive';
import { imperialColors } from '../../../../designs/imperialTheme';
import { goldSipStyles } from '../styles/goldSip.styles';

export interface AutoDebitDateCardProps {
  cycleDate: string;
  onChangeDate: () => void;
}

export const AutoDebitDateCard: React.FC<AutoDebitDateCardProps> = ({
  cycleDate,
  onChangeDate,
}) => {
  return (
    <View style={goldSipStyles.cycleDateCard}>
      <View style={goldSipStyles.cycleLeft}>
        <View style={goldSipStyles.calendarIconCircle}>
          <Icon
            name="calendar"
            size={moderateScale(20)}
            color={imperialColors.secondary}
          />
        </View>

        <View>
          <Text style={goldSipStyles.cycleLabel}>SIP Cycle Date</Text>
          <Text style={goldSipStyles.cycleValue}>{cycleDate}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={goldSipStyles.changeBtn}
        onPress={onChangeDate}
        activeOpacity={0.7}
      >
        <Text style={goldSipStyles.changeBtnText}>Change</Text>
      </TouchableOpacity>
    </View>
  );
};
