/**
 * DigitGold - Diagonal Cut Seam Divider Component
 * Renders the clean angled slope separating the image and the bottom white card
 */

import React from 'react';
import { View } from 'react-native';
import Svg, { Polygon } from 'react-native-svg';
import { onbondingStyles } from '../../styles/onbonding.styles';

export interface DiagonalCutDividerProps {
  width: number;
  height: number;
  fillColor?: string;
}

export const DiagonalCutDivider: React.FC<DiagonalCutDividerProps> = ({
  width,
  height,
  fillColor = '#FFFFFF',
}) => {
  return (
    <View style={onbondingStyles.diagonalSeamWrapper} pointerEvents="none">
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Polygon
          points={`0,${height} ${width},0 ${width},${height}`}
          fill={fillColor}
        />
      </Svg>
    </View>
  );
};
