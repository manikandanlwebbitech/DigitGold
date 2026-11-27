import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { moderateScale, responsiveFontSize } from '../../../../utils/responsive';
import type { DailyRateRow } from '../../../../services/ratesApi';
import { formatINR } from '../../../../utils/format';

export interface LiveGoldRateTickerProps {
  rows: DailyRateRow[];
  isLoading?: boolean;
  isRefreshing?: boolean;
  offline?: boolean;
  error?: string;
  onPress?: () => void;
}

export const LiveGoldRateTicker: React.FC<LiveGoldRateTickerProps> = ({
  rows,
  isLoading = false,
  isRefreshing = false,
  offline = false,
  error = '',
  onPress,
}) => {
  const latest = rows[rows.length - 1];
  const price = latest ? Number(latest.gold24_inr_per_10g) : 0;

  return (
    <TouchableOpacity
      activeOpacity={onPress ? 0.85 : 1}
      onPress={onPress}
      style={styles.card}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={latest ? `Today's gold price ${formatINR(price)} per 10 grams` : "Today's gold price"}
    >
      <View style={styles.rateRow}>
        <Text style={styles.price}>
          {latest ? formatINR(price) : isLoading ? 'Loading...' : '₹7,485.50'}
        </Text>
        {latest ? <Text style={styles.unit}>/ 1g</Text> : null}
        {(isLoading || isRefreshing) ? <ActivityIndicator size="small" color="#A16207" /> : null}
      </View>
      <Text style={styles.caption}>Today's gold price</Text>
      {offline ? <Text style={styles.statusText}>Offline · showing saved rate</Text> : null}
      {error && !latest ? <Text style={styles.statusText}>{error}</Text> : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(16),
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(12),
    borderWidth: 1,
    borderColor: 'rgba(230, 225, 215, 0.7)',
    marginBottom: moderateScale(12),
  },
  rateRow: { flexDirection: 'row', alignItems: 'baseline', gap: moderateScale(5) },
  price: { color: '#35101F', fontSize: responsiveFontSize(22), fontWeight: '800', letterSpacing: -0.4 },
  unit: { color: '#64748B', fontSize: responsiveFontSize(11), fontWeight: '600' },
  caption: { color: '#64748B', fontSize: responsiveFontSize(11), fontWeight: '600', marginTop: moderateScale(2) },
  statusText: { color: '#64748B', fontSize: responsiveFontSize(10), marginTop: moderateScale(4) },
});
