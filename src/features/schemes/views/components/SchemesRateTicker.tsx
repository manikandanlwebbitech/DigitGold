import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { schemesStyles } from '../styles/schemes.styles';

export interface SchemesRateTickerProps {
  rate: number;
  change: string;
  isLoading?: boolean;
  offline?: boolean;
  rateDate?: string;
  onPress?: () => void;
}

export const SchemesRateTicker: React.FC<SchemesRateTickerProps> = ({
  rate,
  change,
  isLoading = false,
  offline = false,
  rateDate,
  onPress,
}) => (
  <TouchableOpacity activeOpacity={0.85} onPress={onPress}>
    <View style={schemesStyles.tickerBar}>
      <View style={schemesStyles.tickerLeft}>
        <View style={schemesStyles.tickerPulseDot} />
        <View>
          <Text style={schemesStyles.tickerLabel}>24K Gold Rate</Text>
          <Text style={schemesStyles.tickerLabel}>
            {offline ? 'Offline - saved rate' : rateDate ? 'Updated ' + rateDate : 'Tap to view all rates'}
          </Text>
        </View>
      </View>

      <View style={schemesStyles.tickerRight}>
        <Text style={schemesStyles.tickerRateValue}>
          {rate > 0
            ? String.fromCharCode(8377) + rate.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
            : isLoading ? 'Loading...' : 'Unavailable'}
          {rate > 0 ? <Text style={schemesStyles.tickerRateUnit}>/g</Text> : null}
        </Text>
        <View style={schemesStyles.tickerChangePill}>
          <Text style={schemesStyles.tickerChangeText}>{change}</Text>
        </View>
      </View>
    </View>
  </TouchableOpacity>
);
