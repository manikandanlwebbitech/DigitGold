/**
 * DigitGold - SIP Frequency Selector Tabs Component
 * Monthly / Quarterly / Yearly
 */

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { goldSipStyles } from '../styles/goldSip.styles';
import type { SipFrequency } from '../../models/goldSip.model';

export interface FrequencySelectorTabsProps {
  frequency: SipFrequency;
  onFrequencyChange: (freq: SipFrequency) => void;
}

const FREQUENCIES: { key: SipFrequency; label: string }[] = [
  { key: 'monthly', label: 'Monthly' },
  { key: 'quarterly', label: 'Quarterly' },
  { key: 'yearly', label: 'Yearly' },
];

export const FrequencySelectorTabs: React.FC<FrequencySelectorTabsProps> = ({
  frequency,
  onFrequencyChange,
}) => {
  return (
    <View style={goldSipStyles.freqSection}>
      <Text style={goldSipStyles.freqLabel}>Investment Frequency</Text>

      <View style={goldSipStyles.freqTabsWrapper}>
        {FREQUENCIES.map((item) => {
          const isActive = frequency === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              style={[goldSipStyles.freqTab, isActive && goldSipStyles.freqTabActive]}
              onPress={() => onFrequencyChange(item.key)}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  goldSipStyles.freqTabText,
                  isActive && goldSipStyles.freqTabTextActive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};
