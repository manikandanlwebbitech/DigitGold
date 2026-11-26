/**
 * DigitGold - Augmont Vault Micro Card Component
 */

import React from 'react';
import { View, Text } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale } from '../../../../utils/responsive';
import { imperialColors } from '../../../../designs/imperialTheme';
import { buyGoldStyles } from '../styles/buyGold.styles';

export const AugmontVaultCard: React.FC = () => {
  return (
    <View style={buyGoldStyles.vaultCard}>
      <View style={buyGoldStyles.vaultLeft}>
        <View style={buyGoldStyles.vaultIconBox}>
          <Icon
            name="lock"
            size={moderateScale(20)}
            color={imperialColors.secondaryFixed}
          />
        </View>

        <View>
          <Text style={buyGoldStyles.vaultTitle}>Augmont Secured Vault</Text>
          <Text style={buyGoldStyles.vaultSub}>100% Physical Gold Backed</Text>
        </View>
      </View>

      <View style={buyGoldStyles.freeStorageBadge}>
        <Text style={buyGoldStyles.freeStorageText}>Free Storage</Text>
      </View>
    </View>
  );
};
