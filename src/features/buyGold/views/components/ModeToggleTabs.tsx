/**
 * DigitGold - Mode Toggle Tabs Component
 * Quick Buy vs Custom Grams
 */

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale } from '../../../../utils/responsive';
import { imperialColors } from '../../../../designs/imperialTheme';
import { buyGoldStyles } from '../styles/buyGold.styles';
import type { BuyGoldMode } from '../../models/buyGold.model';

export interface ModeToggleTabsProps {
  mode: BuyGoldMode;
  onModeChange: (mode: BuyGoldMode) => void;
}

export const ModeToggleTabs: React.FC<ModeToggleTabsProps> = ({
  mode,
  onModeChange,
}) => {
  const isQuick = mode === 'quick';

  return (
    <View style={buyGoldStyles.modeTabsWrapper}>
      <TouchableOpacity
        style={[buyGoldStyles.modeTab, isQuick && buyGoldStyles.modeTabActive]}
        onPress={() => onModeChange('quick')}
        activeOpacity={0.85}
      >
        <Icon
          name="bolt"
          size={moderateScale(16)}
          color={isQuick ? '#FFFFFF' : imperialColors.onSurfaceVariant}
        />
        <Text
          style={[
            buyGoldStyles.modeTabText,
            isQuick && buyGoldStyles.modeTabTextActive,
          ]}
        >
          Quick Buy
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[buyGoldStyles.modeTab, !isQuick && buyGoldStyles.modeTabActive]}
        onPress={() => onModeChange('custom')}
        activeOpacity={0.85}
      >
        <Icon
          name="tune"
          size={moderateScale(16)}
          color={!isQuick ? '#FFFFFF' : imperialColors.onSurfaceVariant}
        />
        <Text
          style={[
            buyGoldStyles.modeTabText,
            !isQuick && buyGoldStyles.modeTabTextActive,
          ]}
        >
          Custom Grams
        </Text>
      </TouchableOpacity>
    </View>
  );
};
