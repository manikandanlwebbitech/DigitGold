/**
 * DigitGold - Preset Chips Grid Component (2x2 Grid)
 * Presets: ₹100, ₹500, ₹1,000 (Popular / active), ₹2,000
 */

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale } from '../../../../utils/responsive';
import { imperialColors } from '../../../../designs/imperialTheme';
import { buyGoldStyles } from '../styles/buyGold.styles';
import type { BuyGoldPreset } from '../../models/buyGold.model';

export interface PresetChipsGridProps {
  presets: BuyGoldPreset[];
  selectedPresetId: string;
  onSelectPreset: (preset: BuyGoldPreset) => void;
}

export const PresetChipsGrid: React.FC<PresetChipsGridProps> = ({
  presets,
  selectedPresetId,
  onSelectPreset,
}) => {
  return (
    <View>
      <View style={buyGoldStyles.presetsHeaderRow}>
        <Text style={buyGoldStyles.presetsTitle}>Popular Presets</Text>
        <View style={buyGoldStyles.zeroFeeRow}>
          <Icon
            name="stars"
            size={moderateScale(14)}
            color={imperialColors.secondary}
          />
          <Text style={buyGoldStyles.zeroFeeText}>Zero Making Fee</Text>
        </View>
      </View>

      <View style={buyGoldStyles.presetGrid}>
        {presets.map((preset) => {
          const isSelected = selectedPresetId === preset.id;

          return (
            <TouchableOpacity
              key={preset.id}
              style={[
                buyGoldStyles.presetCard,
                isSelected && buyGoldStyles.presetCardSelected,
              ]}
              onPress={() => onSelectPreset(preset)}
              activeOpacity={0.85}
            >
              <View style={buyGoldStyles.presetCardTop}>
                <Text
                  style={[
                    buyGoldStyles.presetAmountText,
                    isSelected && buyGoldStyles.presetAmountSelected,
                  ]}
                >
                  {preset.formattedAmount}
                </Text>

                <View
                  style={[
                    buyGoldStyles.presetIconCircle,
                    isSelected && buyGoldStyles.presetIconCircleSelected,
                  ]}
                >
                  <Icon
                    name={isSelected ? 'check' : 'plus'}
                    size={moderateScale(14)}
                    color={isSelected ? '#FFFFFF' : imperialColors.outlineVariant}
                  />
                </View>
              </View>

              <View style={buyGoldStyles.presetBottomRow}>
                <View
                  style={[
                    buyGoldStyles.presetGramsBadge,
                    isSelected && buyGoldStyles.presetGramsBadgeSelected,
                  ]}
                >
                  <Text
                    style={[
                      buyGoldStyles.presetGramsText,
                      isSelected && buyGoldStyles.presetGramsTextSelected,
                    ]}
                  >
                    ({preset.formattedGrams})
                  </Text>
                </View>

                {preset.isPopular && (
                  <Text style={buyGoldStyles.popularPillText}>Popular</Text>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};
