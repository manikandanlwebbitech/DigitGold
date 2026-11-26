/**
 * DigitGold - Curved Arch Seam Divider Component
 * Renders the convex arched dome separating the luxury ring image and bottom card
 * matching the reference UI (media_1795418794169_2823947e.jpg)
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';

export interface CurvedArchDividerProps {
  width: number;
  height: number;
  fillColor?: string;
}

export const CurvedArchDivider: React.FC<CurvedArchDividerProps> = ({
  width,
  height,
  fillColor = '#FFFFFF',
}) => {
  return (
    <View style={[styles.dividerWrapper, { height, marginTop: -height }]} pointerEvents="none">
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Path
          d={`M 0 ${height} Q ${width / 2} 0 ${width} ${height} L ${width} ${height + 2} L 0 ${height + 2} Z`}
          fill={fillColor}
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  dividerWrapper: {
    width: '100%',
    overflow: 'hidden',
    zIndex: 10,
  },
});
