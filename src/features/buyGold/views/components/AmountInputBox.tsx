/**
 * DigitGold - Amount Input Box Component
 * Currency Input with Switch to Grams & Conversion feedback
 */

import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale } from '../../../../utils/responsive';
import { imperialColors } from '../../../../designs/imperialTheme';
import { buyGoldStyles } from '../styles/buyGold.styles';

export interface AmountInputBoxProps {
  amountStr: string;
  isGramsMode: boolean;
  calculatedGrams: string;
  onAmountChange: (text: string) => void;
  onToggleGramsMode: () => void;
  onClear: () => void;
}

export const AmountInputBox: React.FC<AmountInputBoxProps> = ({
  amountStr,
  isGramsMode,
  calculatedGrams,
  onAmountChange,
  onToggleGramsMode,
  onClear,
}) => {
  return (
    <View style={buyGoldStyles.amountCard}>
      {/* Label and Switch mode button */}
      <View style={buyGoldStyles.amountHeaderRow}>
        <Text style={buyGoldStyles.amountLabel}>
          {isGramsMode ? 'Enter Gold Weight' : 'Enter Amount'}
        </Text>

        <TouchableOpacity
          style={buyGoldStyles.switchModeButton}
          onPress={onToggleGramsMode}
          activeOpacity={0.7}
        >
          <Icon
            name="swap"
            size={moderateScale(14)}
            color={imperialColors.secondary}
          />
          <Text style={buyGoldStyles.switchModeText}>
            {isGramsMode ? 'Switch to Rupees' : 'Switch to Grams'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Input row */}
      <View style={buyGoldStyles.inputRow}>
        <Text style={buyGoldStyles.currencyPrefix}>
          {isGramsMode ? 'g' : '₹'}
        </Text>

        <TextInput
          style={buyGoldStyles.textInputField}
          value={amountStr}
          onChangeText={onAmountChange}
          keyboardType="decimal-pad"
          placeholder="0"
          placeholderTextColor={imperialColors.outlineVariant}
          selectionColor={imperialColors.primaryContainer}
        />

        {amountStr.length > 0 && (
          <TouchableOpacity
            style={buyGoldStyles.clearButton}
            onPress={onClear}
            activeOpacity={0.7}
          >
            <Icon
              name="close"
              size={moderateScale(18)}
              color={imperialColors.onSurfaceVariant}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Conversion feedback */}
      <View style={buyGoldStyles.conversionRow}>
        <Icon
          name="info"
          size={moderateScale(16)}
          color={imperialColors.secondary}
        />
        <Text style={buyGoldStyles.conversionText}>
          You will get approx.{' '}
          <Text style={buyGoldStyles.conversionHighlight}>
            {calculatedGrams} g
          </Text>{' '}
          of gold
        </Text>
      </View>
    </View>
  );
};
