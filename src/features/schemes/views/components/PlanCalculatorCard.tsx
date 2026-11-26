/**
 * DigitGold - Plan Calculator Card Component
 */

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale } from '../../../../utils/responsive';
import { imperialColors } from '../../../../designs/imperialTheme';
import { schemesStyles } from '../styles/schemes.styles';

export interface PlanCalculatorCardProps {
  suggestedEma: number;
  bonusEstimate: number;
  onComparePress?: () => void;
}

export const PlanCalculatorCard: React.FC<PlanCalculatorCardProps> = ({
  suggestedEma,
  bonusEstimate,
  onComparePress,
}) => {
  return (
    <View style={schemesStyles.calcCard}>
      <View style={schemesStyles.calcHeader}>
        <Text style={schemesStyles.calcTitle}>Plan Calculator</Text>
        <TouchableOpacity
          style={schemesStyles.compareLink}
          onPress={onComparePress}
          activeOpacity={0.7}
        >
          <Text style={schemesStyles.compareText}>Compare all</Text>
          <Icon
            name="chevronRight"
            size={moderateScale(14)}
            color={imperialColors.secondary}
          />
        </TouchableOpacity>
      </View>

      <View style={schemesStyles.calcInnerCard}>
        <View>
          <Text style={schemesStyles.calcSubLabel}>Suggested Monthly EMA</Text>
          <Text style={schemesStyles.calcValuePrimary}>
            ₹{suggestedEma.toLocaleString('en-IN')}{' '}
            <Text style={schemesStyles.calcValueSub}>/ mo</Text>
          </Text>
        </View>

        <View style={{ alignItems: 'flex-end' }}>
          <Text style={schemesStyles.calcSubLabel}>Est. Benefit at 11 Mo</Text>
          <Text style={schemesStyles.calcBonusHighlight}>
            +₹{bonusEstimate.toLocaleString('en-IN')} Bonus
          </Text>
        </View>
      </View>
    </View>
  );
};
