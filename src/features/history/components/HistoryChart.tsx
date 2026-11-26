/**
 * DigitGold - History Feature: Gold Investment Performance Chart
 */

import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Line, Circle } from 'react-native-svg';
import { historyStyles } from '../styles/history.styles';
import { colors } from '../../../designs/colors';

export const HistoryChart: React.FC = () => {
  return (
    <View style={historyStyles.chartContainer}>
      <Svg width="100%" height={160} viewBox="0 0 320 160" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#FBBF24" stopOpacity={0.45} />
            <Stop offset="60%" stopColor="#FCD34D" stopOpacity={0.15} />
            <Stop offset="100%" stopColor="#FEF3C7" stopOpacity={0} />
          </LinearGradient>
        </Defs>

        {/* Subtle Horizontal Grid Lines */}
        <Line x1={0} y1={35} x2={320} y2={35} stroke="#F1F5F9" strokeDasharray="3 3" strokeWidth={1} />
        <Line x1={0} y1={75} x2={320} y2={75} stroke="#F1F5F9" strokeDasharray="3 3" strokeWidth={1} />
        <Line x1={0} y1={115} x2={320} y2={115} stroke="#F1F5F9" strokeDasharray="3 3" strokeWidth={1} />

        {/* Filled Area Under Curve */}
        <Path
          d="M 0,128 C 25,126 45,120 70,118 C 95,116 115,124 135,116 C 155,108 175,104 195,95 C 215,86 230,88 250,75 C 270,62 285,62 305,68 L 320,64 L 320,160 L 0,160 Z"
          fill="url(#chartGradient)"
        />

        {/* Main Golden Trend Line */}
        <Path
          d="M 0,128 C 25,126 45,120 70,118 C 95,116 115,124 135,116 C 155,108 175,104 195,95 C 215,86 230,88 250,75 C 270,62 285,62 305,68 L 320,64"
          fill="none"
          stroke={colors.gold[600]}
          strokeWidth={2.5}
          strokeLinecap="round"
        />

        {/* Chart Milestone Point Dots */}
        <Circle cx={70} cy={118} r={3} fill={colors.gold[600]} stroke="#FFFFFF" strokeWidth={2} />
        <Circle cx={135} cy={116} r={3} fill={colors.gold[600]} stroke="#FFFFFF" strokeWidth={2} />
        <Circle cx={195} cy={95} r={3} fill={colors.gold[600]} stroke="#FFFFFF" strokeWidth={2} />
        <Circle cx={250} cy={75} r={4} fill={colors.gold[600]} stroke="#FFFFFF" strokeWidth={2} />
      </Svg>
    </View>
  );
};
