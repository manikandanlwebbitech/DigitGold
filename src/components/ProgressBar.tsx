/**
 * DigitGold - Global Progress Bar Component
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { spacing, layout } from '../designs/spacing';
import { radii } from '../designs/radii';
import { responsiveFontSize } from '../utils/responsive';
import type { ProgressBarProps } from '../types/components';

export const progressBarStyles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: spacing.xs,
  },
  track: {
    width: '100%',
    height: layout.progressBarHeight,
    borderRadius: radii.full,
    backgroundColor: colors.slate[100],
    overflow: 'hidden',
  },
  trackAmber: {
    width: '100%',
    height: layout.progressBarHeight,
    borderRadius: radii.full,
    backgroundColor: '#FDE68A',
    overflow: 'hidden',
  },
  trackDarkAmber: {
    width: '100%',
    height: layout.progressBarHeight,
    borderRadius: radii.full,
    backgroundColor: '#EAD4AB',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radii.full,
    backgroundColor: colors.gold[500],
  },
  labelsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  labelTitle: {
    fontSize: responsiveFontSize(12),
    fontWeight: '600',
    color: colors.slate[800],
  },
  labelPercentage: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: colors.slate[900],
  },
  labelValues: {
    fontSize: responsiveFontSize(12),
    fontWeight: '600',
    color: colors.slate[800],
    marginTop: spacing.xxs,
  },
  labelValuesMuted: {
    fontWeight: '400',
    color: colors.slate[400],
  },
});



export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  title,
  showPercentage = true,
  valueLabel,
  totalLabel,
  variant = 'default',
  height,
  fillColor,
  style,
}) => {
  const clampedProgress = Math.min(100, Math.max(0, progress));

  const getTrackStyle = () => {
    switch (variant) {
      case 'amber':
        return progressBarStyles.trackAmber;
      case 'darkAmber':
        return progressBarStyles.trackDarkAmber;
      case 'default':
      default:
        return progressBarStyles.track;
    }
  };

  return (
    <View style={[progressBarStyles.container, style]}>
      {/* Optional Top Label & Percentage */}
      {(title || showPercentage) && (
        <View style={progressBarStyles.labelsRow}>
          {title && <Text style={progressBarStyles.labelTitle}>{title}</Text>}
          {showPercentage && (
            <Text style={progressBarStyles.labelPercentage}>{clampedProgress}%</Text>
          )}
        </View>
      )}

      {/* Optional Current / Target Values */}
      {(valueLabel || totalLabel) && (
        <View style={{ marginBottom: 6 }}>
          <Text style={progressBarStyles.labelValues}>
            {valueLabel}{' '}
            {totalLabel && (
              <Text style={progressBarStyles.labelValuesMuted}>/ {totalLabel}</Text>
            )}
          </Text>
        </View>
      )}

      {/* Progress Track */}
      <View style={[getTrackStyle(), height ? { height } : undefined]}>
        <View
          style={[
            progressBarStyles.fill,
            fillColor ? { backgroundColor: fillColor } : undefined,
            { width: `${clampedProgress}%` },
          ]}
        />
      </View>
    </View>
  );
};
