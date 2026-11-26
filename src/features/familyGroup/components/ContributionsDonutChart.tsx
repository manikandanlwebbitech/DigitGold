/**
 * DigitGold - Family Group Feature: Contributions Donut Chart Component (Responsive)
 */

import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';
import { familyGroupStyles } from '../styles/familyGroup.styles';
import { colors } from '../../../designs/colors';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';
import type { ContributionsDonutChartProps } from '../../../types/features/familyGroup';



export const ContributionsDonutChart: React.FC<ContributionsDonutChartProps> = ({
  totalGrams = 12.45,
}) => {
  const windowWidth = Dimensions.get('window').width;
  // Dynamic responsive chart diameter: 48% of screen width clamped between 160 and 220
  const size = Math.min(220, Math.max(160, Math.round(windowWidth * 0.46)));
  const strokeWidth = moderateScale(22);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // Percentages: Appa (32%), Amma (24%), Anna (20%), Akka (16%), You (8%)
  const segments = [
    { percent: 0.32, color: colors.members.appa },
    { percent: 0.24, color: colors.members.amma },
    { percent: 0.20, color: colors.members.anna },
    { percent: 0.16, color: colors.members.akka },
    { percent: 0.08, color: colors.members.you },
  ];

  let accumulatedPercent = 0;

  return (
    <View style={familyGroupStyles.donutContainer}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <G rotation="-90" origin={`${size / 2}, ${size / 2}`}>
          {segments.map((seg, idx) => {
            const strokeDashoffset = circumference * (1 - seg.percent);
            const rotationOffset = accumulatedPercent * 360;
            accumulatedPercent += seg.percent;

            return (
              <Circle
                key={idx}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke={seg.color}
                strokeWidth={strokeWidth}
                fill="none"
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={strokeDashoffset}
                rotation={rotationOffset}
                origin={`${size / 2}, ${size / 2}`}
                strokeLinecap="round"
              />
            );
          })}
        </G>
      </Svg>

      {/* Donut Center Hole Value */}
      <View style={familyGroupStyles.donutInnerHole}>
        <Text style={[familyGroupStyles.donutTotalText, { fontSize: responsiveFontSize(20) }]}>
          {totalGrams} g
        </Text>
        <Text style={[familyGroupStyles.donutSubText, { fontSize: responsiveFontSize(11) }]}>
          Total
        </Text>
      </View>
    </View>
  );
};
