import React, { useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { moderateScale, responsiveFontSize } from '../../../../utils/responsive';
import type { DailyRateRow } from '../../../../services/ratesApi';
import { formatDate, formatINR } from '../../../../utils/format';

type Purity = '24K' | '22K' | '18K';
type Period = '1W' | '1M' | '6M' | '1Y';

const purityFields: Record<Purity, keyof DailyRateRow> = {
  '24K': 'gold24_inr_per_10g',
  '22K': 'gold22_inr_per_10g',
  '18K': 'gold18_inr_per_10g',
};

const periods: Period[] = ['1W', '1M', '6M', '1Y'];

function getCutoffDate(latestDate: string, period: Period): string {
  const date = new Date(latestDate + 'T00:00:00.000Z');
  if (period === '1W') date.setUTCDate(date.getUTCDate() - 6);
  const monthDelta = period === '1M' ? -1 : period === '6M' ? -6 : period === '1Y' ? -12 : 0;
  if (monthDelta !== 0) {
    const dayOfMonth = date.getUTCDate();
    date.setUTCDate(1);
    date.setUTCMonth(date.getUTCMonth() + monthDelta);
    const lastDayOfTargetMonth = new Date(
      Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0),
    ).getUTCDate();
    date.setUTCDate(Math.min(dayOfMonth, lastDayOfTargetMonth));
  }
  return date.toISOString().slice(0, 10);
}

function makeLinePath(values: number[]): { path: string; lastX: number; lastY: number } {
  const width = 320;
  const height = 84;
  const inset = 7;
  if (values.length === 0) return { path: '', lastX: 0, lastY: 0 };
  const min = Math.min(...values);
  const max = Math.max(...values);
  const spread = max - min || 1;
  const points = values.map((value, index) => {
    const x = values.length === 1 ? width / 2 : (index / (values.length - 1)) * width;
    const y = height - inset - ((value - min) / spread) * (height - inset * 2);
    return { x, y };
  });
  const path = points.map((point, index) =>
    (index === 0 ? 'M ' : 'L ') + point.x.toFixed(1) + ' ' + point.y.toFixed(1),
  ).join(' ');
  const last = points[points.length - 1];
  return { path, lastX: last.x, lastY: last.y };
}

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
  const [purity, setPurity] = useState<Purity>('24K');
  const [period, setPeriod] = useState<Period>('1W');
  const latest = rows[rows.length - 1];
  const cutoff = latest ? getCutoffDate(latest.date, period) : '';
  const visibleRows = useMemo(
    () => latest
      ? rows.filter((row) => row.date >= cutoff && row.date <= latest.date)
      : [],
    [rows, latest, cutoff],
  );
  const valueKey = purityFields[purity];
  const latestPrice = latest ? Number(latest[valueKey]) : 0;
  const chart = makeLinePath(visibleRows.map((row) => Number(row[valueKey])));

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Gold price</Text>
          <Text style={styles.updatedDate}>
            {latest ? 'As of ' + formatDate(latest.date) : offline ? 'Offline' : 'Daily rates'}
          </Text>
        </View>
        <View style={styles.headerRight}>
          {(isLoading || isRefreshing) ? <ActivityIndicator size="small" color="#A16207" /> : null}
          <TouchableOpacity
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel="Open all gold and silver rates"
            style={styles.detailsButton}
          >
            <Text style={styles.detailsText}>All rates</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.priceRow}>
        <Text style={styles.price}>
          {latest ? formatINR(latestPrice) : isLoading ? 'Loading...' : 'Unavailable'}
        </Text>
        {latest ? <Text style={styles.unit}> / 10g</Text> : null}
      </View>
      {offline ? <Text style={styles.statusText}>Offline - saved rates</Text> : null}
      {error && !latest ? <Text style={styles.statusText}>{error}</Text> : null}

      <View style={styles.selectorRow}>
        {(['24K', '22K', '18K'] as Purity[]).map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => setPurity(item)}
            style={[styles.purityChip, purity === item && styles.purityChipSelected]}
            accessibilityRole="button"
            accessibilityState={{ selected: purity === item }}
          >
            <Text style={[styles.purityText, purity === item && styles.purityTextSelected]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.periodRow}>
        {periods.map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => setPeriod(item)}
            style={[styles.periodChip, period === item && styles.periodChipSelected]}
            accessibilityRole="button"
            accessibilityState={{ selected: period === item }}
          >
            <Text style={[styles.periodText, period === item && styles.periodTextSelected]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.chartWrap}>
        {chart.path ? (
          <Svg width="100%" height={moderateScale(76)} viewBox="0 0 320 84" preserveAspectRatio="none">
            <Line x1="0" y1="8" x2="320" y2="8" stroke="#F1E9D9" strokeWidth="1" />
            <Line x1="0" y1="42" x2="320" y2="42" stroke="#F1E9D9" strokeWidth="1" />
            <Line x1="0" y1="76" x2="320" y2="76" stroke="#F1E9D9" strokeWidth="1" />
            <Path d={chart.path} fill="none" stroke="#C18A22" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <Circle cx={chart.lastX} cy={chart.lastY} r="4.5" fill="#8A5A10" />
          </Svg>
        ) : (
          <View style={styles.emptyChart}>
            <Text style={styles.emptyChartText}>{isLoading ? 'Loading price history...' : 'No history for this period'}</Text>
          </View>
        )}
      </View>

      <View style={styles.chartDates}>
        <Text style={styles.chartDateText}>
          {visibleRows.length ? formatDate(visibleRows[0].date) : ''}
        </Text>
        <Text style={styles.chartDateText}>
          {visibleRows.length && latest ? formatDate(latest.date) : ''}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(18),
    padding: moderateScale(14),
    borderWidth: 1,
    borderColor: 'rgba(230, 225, 215, 0.7)',
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: '#0F172A', fontSize: responsiveFontSize(15), fontWeight: '800' },
  updatedDate: { color: '#64748B', fontSize: responsiveFontSize(10), marginTop: 3 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: moderateScale(10) },
  detailsButton: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14, backgroundColor: '#FFF7E6' },
  detailsText: { color: '#854D0E', fontSize: responsiveFontSize(10), fontWeight: '700' },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: moderateScale(8) },
  price: { color: '#35101F', fontSize: responsiveFontSize(25), fontWeight: '800', letterSpacing: -0.4 },
  unit: { color: '#64748B', fontSize: responsiveFontSize(12), fontWeight: '600' },
  statusText: { color: '#64748B', fontSize: responsiveFontSize(10), marginTop: 2 },
  selectorRow: { flexDirection: 'row', gap: moderateScale(8), marginTop: moderateScale(11) },
  purityChip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, backgroundColor: '#F5F5F4' },
  purityChipSelected: { backgroundColor: '#6A1737' },
  purityText: { color: '#57534E', fontSize: responsiveFontSize(11), fontWeight: '700' },
  purityTextSelected: { color: '#FFFFFF' },
  periodRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: moderateScale(10) },
  periodChip: { flex: 1, alignItems: 'center', paddingVertical: 6, borderRadius: 12, marginHorizontal: 2 },
  periodChipSelected: { backgroundColor: '#FFF3D6' },
  periodText: { color: '#78716C', fontSize: responsiveFontSize(10), fontWeight: '700' },
  periodTextSelected: { color: '#854D0E' },
  chartWrap: { height: moderateScale(76), marginTop: moderateScale(5) },
  emptyChart: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyChartText: { color: '#94A3B8', fontSize: responsiveFontSize(10) },
  chartDates: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 2 },
  chartDateText: { color: '#94A3B8', fontSize: responsiveFontSize(9) },
});
