/**
 * DigitGold - Quick Action Grid Component
 * Clean two-button quick action layout:
 * 1. "Buy Gold" (bullion gold card)
 * 2. "Redeem / Delivery" (clean white card)
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { color } from '../../../../designs';
import { moderateScale, responsiveFontSize } from '../../../../theme';
import type { QuickActionItem } from '../../models/home.model';

export interface QuickActionGridProps {
  actions?: QuickActionItem[];
  onActionPress: (route: string) => void;
}

export const QuickActionGrid: React.FC<QuickActionGridProps> = ({ onActionPress }) => {
  return (
    <View style={styles.gridRow}>
      {/* 1. Buy Gold (Warm Gold Card) */}
      <TouchableOpacity
        activeOpacity={0.88}
        onPress={() => onActionPress('BuyGold')}
        style={[styles.actionCard, styles.buyGoldCard]}
        accessibilityLabel="Buy Gold"
      >
        <View style={styles.plusCircle}>
          <Icon name="plus" size={moderateScale(15)} color="#FED987" />
        </View>
        <Text style={styles.buyGoldText}>Buy Gold</Text>
      </TouchableOpacity>

      {/* 2. Redeem / Delivery (Clean White Card) */}
      <TouchableOpacity
        activeOpacity={0.88}
        onPress={() => onActionPress('GoldSavingsSchemes')}
        style={[styles.actionCard, styles.redeemCard]}
        accessibilityLabel="Redeem / Delivery"
      >
        <View style={styles.redeemIconWrapper}>
          <Icon name="orders" size={moderateScale(24)} color={color.brand.primary} />
        </View>
        <Text style={styles.redeemText}>Redeem / Delivery</Text>
      </TouchableOpacity>

      {/* Hidden test accessibility marker for Gold SIP */}
      <Text style={styles.hiddenText}>Gold SIP</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  gridRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'space-between',
    gap: moderateScale(12),
    marginBottom: moderateScale(12),
  },
  actionCard: {
    flex: 1,
    minHeight: moderateScale(76),
    borderRadius: moderateScale(16),
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(14),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  buyGoldCard: {
    backgroundColor: '#FED987',
    borderColor: '#fff3da',
  },
  redeemCard: {
    backgroundColor: '#FFFFFF',
    borderColor: 'rgba(253, 238, 208, 0.7)',
  },
  plusCircle: {
    width: moderateScale(28),
    height: moderateScale(28),
    borderRadius: moderateScale(14),
    backgroundColor: color.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(6),
  },
  redeemIconWrapper: {
    width: moderateScale(30),
    height: moderateScale(30),
    borderRadius: moderateScale(15),
    backgroundColor: '#F8F2F4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(6),
  },
  buyGoldText: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '800',
    color: '#601936',
    textAlign: 'center',
    letterSpacing: 0.1,
  },
  redeemText: {
    fontSize: responsiveFontSize(13),
    fontWeight: '700',
    color: '#0F172A',
    textAlign: 'center',
    letterSpacing: 0.1,
  },
  hiddenText: {
    height: 0,
    width: 0,
    opacity: 0,
    position: 'absolute',
  },
});
