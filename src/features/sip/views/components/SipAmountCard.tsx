/**
 * DigitGold - SIP Amount Card with Presets Component
 */

import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale } from '../../../../utils/responsive';
import { imperialColors } from '../../../../designs/imperialTheme';
import { goldSipStyles } from '../styles/goldSip.styles';

export interface SipAmountCardProps {
  amountStr: string;
  presets: number[];
  onAmountChange: (text: string) => void;
  onSelectPreset: (preset: number) => void;
}

export const SipAmountCard: React.FC<SipAmountCardProps> = ({
  amountStr,
  presets,
  onAmountChange,
  onSelectPreset,
}) => {
  const currentNum = parseFloat(amountStr) || 0;

  return (
    <View style={goldSipStyles.amountCard}>
      <View style={goldSipStyles.amountHeader}>
        <Text style={goldSipStyles.amountLabel}>Monthly Amount</Text>
        <Text style={goldSipStyles.minBadge}>Min ₹100</Text>
      </View>

      <View style={goldSipStyles.amountInputContainer}>
        <View style={goldSipStyles.amountInputWrapper}>
          <Text style={goldSipStyles.currencySymbol}>₹</Text>
          <TextInput
            style={goldSipStyles.amountTextInput}
            value={amountStr}
            onChangeText={onAmountChange}
            keyboardType="number-pad"
            placeholder="0"
            selectionColor={imperialColors.primaryContainer}
          />
        </View>

        <View style={goldSipStyles.optionsBadge}>
          <Text style={goldSipStyles.optionsText}>Options</Text>
          <Icon
            name="forward"
            size={moderateScale(12)}
            color={imperialColors.onSurface}
          />
        </View>
      </View>

      {/* Preset Chips */}
      <View style={goldSipStyles.chipsRow}>
        {presets.map((presetVal) => {
          const isSelected = currentNum === presetVal;
          return (
            <TouchableOpacity
              key={presetVal}
              style={[
                goldSipStyles.chipItem,
                isSelected && goldSipStyles.chipItemActive,
              ]}
              onPress={() => onSelectPreset(presetVal)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  goldSipStyles.chipText,
                  isSelected && goldSipStyles.chipTextActive,
                ]}
              >
                ₹{presetVal.toLocaleString('en-IN')}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};
