/**
 * DigitGold - 12-Month Projected Gold Savings Calculator Card Component
 */

import React from 'react';
import { View, Text } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale } from '../../../../utils/responsive';
import { imperialColors } from '../../../../designs/imperialTheme';
import { goldSipStyles } from '../styles/goldSip.styles';

export interface ProjectionCalculatorCardProps {
  projectedGrams: string;
  projectedRupees: string;
}

export const ProjectionCalculatorCard: React.FC<ProjectionCalculatorCardProps> = ({
  projectedGrams,
  projectedRupees,
}) => {
  return (
    <View style={goldSipStyles.projectionCard}>
      <View style={goldSipStyles.projectionGlow} pointerEvents="none" />

      {/* Header */}
      <View style={goldSipStyles.projectionHeader}>
        <Text style={goldSipStyles.projectionHeaderLabel}>
          12-Month Projection
        </Text>
        <Icon
          name="trendingUp"
          size={moderateScale(18)}
          color={imperialColors.secondaryFixed}
        />
      </View>

      {/* Stats Row */}
      <View style={goldSipStyles.projectionStatsRow}>
        <View style={goldSipStyles.projectionStatCol}>
          <Text style={goldSipStyles.projectionStatLabel}>
            Accumulated Weight
          </Text>
          <Text style={goldSipStyles.projectionStatWeight}>
            {projectedGrams}
          </Text>
        </View>

        <View style={[goldSipStyles.projectionStatCol, { alignItems: 'flex-end' }]}>
          <Text style={goldSipStyles.projectionStatLabel}>
            Est. Value (12M)
          </Text>
          <Text style={goldSipStyles.projectionStatValue}>
            {projectedRupees}
          </Text>
        </View>
      </View>

      {/* Footnote */}
      <View style={goldSipStyles.projectionFootnote}>
        <View style={goldSipStyles.projectionFootnoteLeft}>
          <Icon
            name="shield"
            size={moderateScale(14)}
            color={imperialColors.secondaryFixed}
          />
          <Text style={goldSipStyles.projectionFootnoteText}>
            Insured BRINKS Vault Storage
          </Text>
        </View>

        <Text style={goldSipStyles.projectionFootnoteText}>
          0% Making Charges
        </Text>
      </View>
    </View>
  );
};
