/**
 * DigitGold - Gold Growth Sparkline SVG Chart Component
 */

import React from 'react';
import { View, Text, useWindowDimensions, StyleSheet } from 'react-native';
import Svg, {
  Defs,
  LinearGradient,
  Stop,
  Line,
  Path,
  Circle,
} from 'react-native-svg';
import { moderateScale, responsiveFontSize } from '../../../../theme';

export interface GoldSparklineChartProps {
  yieldPercentage: string;
}

export const GoldSparklineChart: React.FC<GoldSparklineChartProps> = ({
  yieldPercentage,
}) => {
  const { width } = useWindowDimensions();
  const chartWidth = Math.max(width - moderateScale(68), 260);
  const chartHeight = moderateScale(56);

  return (
    <View style={styles.chartWrapper}>
      <View style={styles.chartLabelRow}>
        <Text style={styles.chartLabel}>Portfolio Yield (Last 30 Days)</Text>
        <Text style={styles.chartYield}>{yieldPercentage}</Text>
      </View>

      <Svg
        width={chartWidth}
        height={chartHeight}
        viewBox="0 0 320 60"
        preserveAspectRatio="none"
      >
        <Defs>
          <LinearGradient id="goldChartGradient" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#ffd8e8" stopOpacity={0.38} />
            <Stop offset="60%" stopColor="#ffe088" stopOpacity={0.12} />
            <Stop offset="100%" stopColor="#ffe088" stopOpacity={0} />
          </LinearGradient>
          <LinearGradient id="goldLineGradient" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0%" stopColor="#ffafd6" />
            <Stop offset="40%" stopColor="#ffe088" />
            <Stop offset="100%" stopColor="#fed65b" />
          </LinearGradient>
        </Defs>

        {/* Reference Grid Lines */}
        <Line
          x1="0"
          y1="48"
          x2="320"
          y2="48"
          stroke="rgba(255,255,255,0.08)"
          strokeDasharray="3 3"
        />
        <Line
          x1="0"
          y1="24"
          x2="320"
          y2="24"
          stroke="rgba(255,255,255,0.08)"
          strokeDasharray="3 3"
        />

        {/* Gradient Area Fill */}
        <Path
          d="M 0,46 C 45,45 70,36 105,38 C 145,40 175,26 215,22 C 255,18 280,10 320,6 L 320,58 L 0,58 Z"
          fill="url(#goldChartGradient)"
        />

        {/* Radiant Metallic Stroke */}
        <Path
          d="M 0,46 C 45,45 70,36 105,38 C 145,40 175,26 215,22 C 255,18 280,10 320,6"
          fill="none"
          stroke="url(#goldLineGradient)"
          strokeLinecap="round"
          strokeWidth={2.5}
        />

        {/* Milestone Node */}
        <Circle
          cx="317"
          cy="7"
          r="4.5"
          fill="#FFFFFF"
          stroke="#FED65B"
          strokeWidth={2.5}
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  chartWrapper: {
    marginTop: moderateScale(10),
  },
  chartLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: moderateScale(4),
  },
  chartLabel: {
    fontSize: responsiveFontSize(11),
    color: '#FFE7EE',
    opacity: 0.8,
  },
  chartYield: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: '#86EFAC',
  },
});
