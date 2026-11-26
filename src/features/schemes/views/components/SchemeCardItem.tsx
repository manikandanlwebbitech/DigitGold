/**
 * DigitGold - Individual Scheme Card Item Component
 */

import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale } from '../../../../utils/responsive';
import { imperialColors } from '../../../../designs/imperialTheme';
import { schemesStyles } from '../styles/schemes.styles';
import type { GoldSavingsPlan } from '../../models/schemes.model';

export interface SchemeCardItemProps {
  plan: GoldSavingsPlan;
  onPress: (plan: GoldSavingsPlan) => void;
}

export const SchemeCardItem: React.FC<SchemeCardItemProps> = ({
  plan,
  onPress,
}) => {
  const getBadgeStyle = () => {
    switch (plan.badgeStyle) {
      case 'popular':
        return {
          bg: schemesStyles.badgePopular,
          text: schemesStyles.badgePopularText,
        };
      case 'vip':
        return {
          bg: schemesStyles.badgeVip,
          text: schemesStyles.badgeVipText,
        };
      default:
        return {
          bg: schemesStyles.badgeOneTime,
          text: schemesStyles.badgeDefaultText,
        };
    }
  };

  const badgeTheme = getBadgeStyle();

  return (
    <TouchableOpacity
      style={schemesStyles.schemeCard}
      onPress={() => onPress(plan)}
      activeOpacity={0.88}
    >
      <View style={schemesStyles.schemeCardLeft}>
        <View style={schemesStyles.thumbnailContainer}>
          <Image
            source={plan.image}
            style={schemesStyles.thumbnailImg}
            resizeMode="cover"
          />
        </View>

        <View style={schemesStyles.schemeInfoCol}>
          <View style={schemesStyles.badgesRow}>
            <View style={[schemesStyles.primaryBadge, badgeTheme.bg]}>
              <Text style={[schemesStyles.primaryBadgeText, badgeTheme.text]}>
                {plan.primaryBadge}
              </Text>
            </View>

            <View style={schemesStyles.secondaryBadge}>
              <Text style={schemesStyles.secondaryBadgeText}>
                {plan.secondaryBadge}
              </Text>
            </View>
          </View>

          <Text style={schemesStyles.schemeTitle} numberOfLines={1}>
            {plan.title}
          </Text>

          <View style={schemesStyles.schemeMetaRow}>
            <Text style={schemesStyles.tenureBold}>{plan.tenureOrType}</Text>
            <Text style={schemesStyles.metaDot}>•</Text>
            <Text style={schemesStyles.minInvestmentText} numberOfLines={1}>
              {plan.minInvestment}
            </Text>
          </View>
        </View>
      </View>

      <View style={schemesStyles.chevronCircle}>
        <Icon
          name="chevronRight"
          size={moderateScale(18)}
          color={imperialColors.onSurfaceVariant}
        />
      </View>
    </TouchableOpacity>
  );
};
