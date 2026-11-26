/**
 * DigitGold - Home Feature: Gold Balance Card Component (Responsive)
 * Supports Light mode balance card and Image 2's Luxury Dark Asset Management UI
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Svg, {
  Polygon,
  G,
  Defs,
  LinearGradient,
  Stop,
  Path,
  Circle,
  Text as SvgText,
} from 'react-native-svg';
import { cardStyles } from '../../../components/Card';
import { colors } from '../../../designs/colors';
import { useTheme } from '../../../theme/ThemeContext';
import { TrendBadge } from '../../../components/Badge';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';
import type { GoldBalanceCardProps } from '../../../types/features/home';

const TIMEFRAMES = ['1D', '1W', '1M', '1Y'] as const;

export const GoldBalanceCard: React.FC<GoldBalanceCardProps> = ({
  grams = 2.45,
  inrValue = 24780,
  growthPercentage = '+2.4%',
  showChart = true,
}) => {
  const { isDark } = useTheme();
  const [selectedPeriod, setSelectedPeriod] = useState<string>('1M');

  return (
    <View
      style={[
        cardStyles.navyGoldCard,
        isDark && {
          backgroundColor: '#121824',
          borderColor: 'rgba(245, 192, 66, 0.4)',
        },
      ]}
    >
      {/* Top Header Row: Balance / Title & 3D Gold Bar Graphic */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        {/* Left Metrics */}
        <View style={{ flex: 1, paddingRight: moderateScale(8) }}>
          <Text
            style={{
              fontSize: responsiveFontSize(11),
              fontWeight: '600',
              color: isDark ? colors.slate[400] : colors.slate[300],
              textTransform: 'uppercase',
              letterSpacing: 0.6,
            }}
          >
            {isDark ? 'Total Gold Value' : 'Your Gold Balance'}
          </Text>

          {isDark ? (
            <View style={{ marginTop: 4 }}>
              <Text
                style={{
                  fontSize: responsiveFontSize(26),
                  fontWeight: '800',
                  color: colors.common.white,
                  letterSpacing: -0.5,
                }}
              >
                ₹ {inrValue > 100000 ? inrValue.toLocaleString('en-IN') : '2,45,680'}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: moderateScale(8),
                  marginTop: 4,
                }}
              >
                <TrendBadge value={growthPercentage} />
                <Text
                  style={{
                    fontSize: responsiveFontSize(12),
                    fontWeight: '600',
                    color: colors.gold[300],
                  }}
                >
                  {grams.toFixed(3)} g (24K 99.9%)
                </Text>
              </View>
            </View>
          ) : (
            <View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'baseline',
                  gap: moderateScale(4),
                  marginTop: 4,
                }}
              >
                <Text
                  style={{
                    fontSize: responsiveFontSize(30),
                    fontWeight: '800',
                    color: colors.common.white,
                    letterSpacing: -0.5,
                  }}
                >
                  {grams.toFixed(3)}
                </Text>
                <Text
                  style={{
                    fontSize: responsiveFontSize(18),
                    fontWeight: '700',
                    color: colors.gold[400],
                  }}
                >
                  g
                </Text>
              </View>
              <Text
                style={{
                  fontSize: responsiveFontSize(12),
                  fontWeight: '400',
                  color: colors.slate[300],
                  marginTop: 2,
                }}
              >
                ≈ ₹{inrValue.toLocaleString('en-IN')}
              </Text>
            </View>
          )}
        </View>

        {/* Right 3D Isometric Gold Bars Illustration */}
        <View style={{ alignItems: 'flex-end', justifyContent: 'center' }}>
          <Svg
            width={moderateScale(84)}
            height={moderateScale(52)}
            viewBox="0 0 120 80"
          >
            <Defs>
              <LinearGradient id="goldTop" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#FFF2A3" />
                <Stop offset="100%" stopColor="#E5A61E" />
              </LinearGradient>
              <LinearGradient id="goldFront" x1="0%" y1="0%" x2="0%" y2="100%">
                <Stop offset="0%" stopColor="#D9900B" />
                <Stop offset="100%" stopColor="#8F5904" />
              </LinearGradient>
              <LinearGradient id="goldSide" x1="0%" x2="100%" y1="0%" y2="0%">
                <Stop offset="0%" stopColor="#FCD34D" />
                <Stop offset="100%" stopColor="#B47206" />
              </LinearGradient>
            </Defs>

            {/* Bottom Left Bar */}
            <G transform="translate(10, 24)">
              <Polygon fill="url(#goldTop)" points="20,0 55,0 45,14 10,14" />
              <Polygon fill="url(#goldFront)" points="10,14 45,14 45,28 10,28" />
              <Polygon fill="url(#goldSide)" points="45,14 55,0 55,14 45,28" />
            </G>

            {/* Bottom Right Bar */}
            <G transform="translate(50, 32)">
              <Polygon fill="url(#goldTop)" points="20,0 55,0 45,14 10,14" />
              <Polygon fill="url(#goldFront)" points="10,14 45,14 45,28 10,28" />
              <Polygon fill="url(#goldSide)" points="45,14 55,0 55,14 45,28" />
            </G>

            {/* Top Center Bar */}
            <G transform="translate(32, 10)">
              <Polygon fill="url(#goldTop)" points="20,0 55,0 45,15 10,15" />
              <Polygon fill="url(#goldFront)" points="10,15 45,15 45,30 10,30" />
              <Polygon fill="url(#goldSide)" points="45,15 55,0 55,15 45,30" />
              <SvgText
                fill="#8F5904"
                fontSize="5"
                fontWeight="bold"
                letterSpacing="0.5"
                x="24"
                y="11"
              >
                999.9
              </SvgText>
            </G>
          </Svg>

          {!isDark && (
            <TrendBadge value={growthPercentage} style={{ marginTop: 4 }} />
          )}
        </View>
      </View>

      {/* Dark Mode Asset Management Chart & Period Selector (Image 2) */}
      {isDark && showChart && (
        <View style={{ marginTop: moderateScale(14) }}>
          {/* Glowing Gold Sparkline Chart */}
          <View style={{ height: moderateScale(54), marginVertical: moderateScale(4) }}>
            <Svg width="100%" height={moderateScale(54)} viewBox="0 0 320 60">
              <Defs>
                <LinearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0%" stopColor="#F5C042" stopOpacity="0.45" />
                  <Stop offset="100%" stopColor="#F5C042" stopOpacity="0.0" />
                </LinearGradient>
              </Defs>
              <Path
                d="M 0 50 Q 30 45 60 48 T 120 32 T 180 35 T 240 18 T 320 12 L 320 60 L 0 60 Z"
                fill="url(#chartGlow)"
              />
              <Path
                d="M 0 50 Q 30 45 60 48 T 120 32 T 180 35 T 240 18 T 320 12"
                stroke="#F5C042"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
              <Circle cx="320" cy="12" r="3.5" fill="#F5C042" />
            </Svg>
          </View>

          {/* Timeframe Selector Pills (1D, 1W, 1M, 1Y) */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: '#0A0E17',
              borderRadius: moderateScale(12),
              padding: moderateScale(3),
              marginTop: moderateScale(6),
            }}
          >
            {TIMEFRAMES.map((period) => {
              const isSelected = selectedPeriod === period;
              return (
                <TouchableOpacity
                  key={period}
                  activeOpacity={0.8}
                  onPress={() => setSelectedPeriod(period)}
                  style={{
                    flex: 1,
                    paddingVertical: moderateScale(5),
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: moderateScale(9),
                    backgroundColor: isSelected ? '#F5C042' : 'transparent',
                  }}
                >
                  <Text
                    style={{
                      fontSize: responsiveFontSize(11),
                      fontWeight: isSelected ? '800' : '600',
                      color: isSelected ? '#0A0E17' : colors.slate[400],
                    }}
                  >
                    {period}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}
    </View>
  );
};
