
/**
 * DigitGold - Profile Stats Bar Component
 * Premium Burgundy Gradient - 3 Column Layout
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { Icon } from '../../../components/Icon';
import {
  moderateScale,
  responsiveFontSize,
} from '../../../utils/responsive';

export interface ProfileStatsBarProps {
  activePlans: number;
  accumulatedGrams: number;
  vaultInsured: boolean;
}

export const ProfileStatsBar: React.FC<ProfileStatsBarProps> = ({
  activePlans = 2,
  accumulatedGrams = 24.50,
  vaultInsured = true,
}) => {
  return (
    <LinearGradient
      colors={['#35101F', '#4B1D32', '#642B43']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Active Plans */}
      <View style={styles.column}>
        <Text style={styles.labelPlans}>ACTIVE PLANS</Text>
        <Text style={styles.valueWhite}>
          {`${activePlans} Plans`}
        </Text>
      </View>

      <View style={styles.divider} />

      {/* Accumulated Gold */}
      <View style={styles.column}>
        <Text style={styles.labelGold}>ACCUMULATED</Text>
        <Text style={styles.valueGold}>
          {`${accumulatedGrams.toFixed(2)} g`}
        </Text>
      </View>

      <View style={styles.divider} />

      {/* Vault Insurance */}
      <View style={styles.column}>
        <Text style={styles.labelVault}>VAULT</Text>

        <View style={styles.vaultValueRow}>
          <Icon
            name="shield"
            size={moderateScale(12)}
            color={vaultInsured ? '#34D399' : '#F87171'}
          />

          <Text
            style={[
              styles.valueVault,
              !vaultInsured && styles.vaultNotInsured,
            ]}
          >
            {vaultInsured ? '100% Insured' : 'Not Insured'}
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: moderateScale(16),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: moderateScale(14),
    paddingHorizontal: moderateScale(12),
    marginBottom: moderateScale(12),
    height: moderateScale(100),
    overflow: 'hidden',

    // Subtle premium border
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },

  column: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  divider: {
    width: 1,
    height: '60%',
    backgroundColor: 'rgba(255,255,255,0.16)',
  },

  labelPlans: {
    fontSize: responsiveFontSize(9.5),
    fontWeight: '700',
    color: '#E1CFD6',
    letterSpacing: 0.5,
    marginBottom: moderateScale(4),
  },

  valueWhite: {
    fontSize: responsiveFontSize(15),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },

  labelGold: {
    fontSize: responsiveFontSize(9.5),
    fontWeight: '700',
    color: '#F0D28A',
    letterSpacing: 0.5,
    marginBottom: moderateScale(4),
  },

  valueGold: {
    fontSize: responsiveFontSize(16),
    fontWeight: '800',
    color: '#FFD76A',
    letterSpacing: -0.2,
  },

  labelVault: {
    fontSize: responsiveFontSize(9.5),
    fontWeight: '700',
    color: '#E1CFD6',
    letterSpacing: 0.5,
    marginBottom: moderateScale(4),
  },

  vaultValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(3),
  },

  valueVault: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: '#34D399',
  },

  vaultNotInsured: {
    color: '#F87171',
  },
});
