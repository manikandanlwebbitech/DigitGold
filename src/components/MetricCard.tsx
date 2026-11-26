/**
 * DigitGold - Global Metric Cards & Tickers
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Circle } from 'react-native-svg';
import { colors } from '../theme';
import { spacing } from '../designs/spacing';
import { radii } from '../designs/radii';
import { moderateScale, responsiveFontSize } from '../utils/responsive';
import { useTheme } from '../theme/ThemeContext';
import { TrendBadge } from './Badge';
import type { LivePriceTickerProps, GoldBalanceMetricProps } from '../types/components';

export const metricCardStyles = StyleSheet.create({
  // Live Gold Price Ticker Card
  priceTickerCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.card,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.slate[100],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  priceTickerLeft: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  priceLabel: {
    fontSize: responsiveFontSize(11),
    fontWeight: '600',
    color: colors.slate[500],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
    marginTop: 2,
    flexWrap: 'wrap',
  },
  priceValue: {
    fontSize: responsiveFontSize(16),
    fontWeight: '800',
    color: colors.slate[900],
  },
  priceUnit: {
    fontSize: responsiveFontSize(12),
    fontWeight: '400',
    color: colors.slate[500],
  },
  trendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: colors.status.success,
  },
  sparklineContainer: {
    width: moderateScale(90),
    height: moderateScale(34),
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Balance Card Metric Content
  balanceTitle: {
    fontSize: responsiveFontSize(11),
    fontWeight: '600',
    color: colors.slate[300],
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  balanceGramsRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.xs,
    marginTop: 2,
  },
  balanceGrams: {
    fontSize: responsiveFontSize(32),
    fontWeight: '800',
    color: colors.common.white,
    letterSpacing: -0.5,
  },
  balanceUnit: {
    fontSize: responsiveFontSize(18),
    fontWeight: '700',
    color: colors.gold[400],
  },
  balanceInr: {
    fontSize: responsiveFontSize(12),
    fontWeight: '400',
    color: colors.slate[300],
    marginTop: 2,
  },
});

// 1. Live Gold Price Ticker Card with Sparkline

export const LivePriceTicker: React.FC<LivePriceTickerProps> = ({
  pricePerGram = 10112,
  percentageChange = '+1.8%',
  onPress,
  style,
}) => {
  const { theme, isDark } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      disabled={!onPress}
      onPress={onPress}
      style={[
        metricCardStyles.priceTickerCard,
        {
          backgroundColor: theme.colors.surface.card,
          borderColor: isDark ? theme.colors.common.borderLight : colors.slate[100],
        },
        style,
      ]}
    >
      <View style={metricCardStyles.priceTickerLeft}>
        <Text style={[metricCardStyles.priceLabel, { color: theme.colors.text.muted }]}>
          Live Gold Rate
        </Text>
        <View style={metricCardStyles.priceRow}>
          <Text style={[metricCardStyles.priceValue, { color: theme.colors.text.primary }]}>
            ₹{pricePerGram.toLocaleString('en-IN')}
            <Text style={[metricCardStyles.priceUnit, { color: theme.colors.text.muted }]}>
              /gm
            </Text>
          </Text>
          <TrendBadge value={percentageChange} />
        </View>
      </View>

      {/* Golden Trendline Sparkline Graph */}
      <View style={metricCardStyles.sparklineContainer}>
        <Svg width={96} height={34} viewBox="0 0 110 36">
          <Defs>
            <LinearGradient id="sparklineGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={theme.colors.gold[500]} stopOpacity="0.3" />
              <Stop offset="1" stopColor={theme.colors.gold[500]} stopOpacity="0" />
            </LinearGradient>
          </Defs>
          <Path
            d="M2,28 C15,28 25,24 35,25 C45,26 55,18 68,19 C80,20 90,8 108,5 L108,36 L2,36 Z"
            fill="url(#sparklineGrad)"
          />
          <Path
            d="M2,28 C15,28 25,24 35,25 C45,26 55,18 68,19 C80,20 90,8 108,5"
            stroke={theme.colors.gold[500]}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Circle cx="108" cy="5" r="3" fill={theme.colors.gold[500]} />
        </Svg>
      </View>
    </TouchableOpacity>
  );
};

// 2. Gold Balance Metric Display


export const GoldBalanceMetric: React.FC<GoldBalanceMetricProps> = ({
  grams,
  inrValue,
  style,
}) => {
  return (
    <View style={style}>
      <Text style={metricCardStyles.balanceTitle}>Your Gold Balance</Text>
      <View style={metricCardStyles.balanceGramsRow}>
        <Text style={metricCardStyles.balanceGrams}>{grams.toFixed(3)}</Text>
        <Text style={metricCardStyles.balanceUnit}>g</Text>
      </View>
      <Text style={metricCardStyles.balanceInr}>
        ≈ ₹{inrValue.toLocaleString('en-IN')}
      </Text>
    </View>
  );
};
