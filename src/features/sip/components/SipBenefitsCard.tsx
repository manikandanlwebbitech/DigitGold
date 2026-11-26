/**
 * DigitGold - Gold SIP Feature: Benefits Card Component
 */

import React from 'react';
import { View, Text } from 'react-native';
import { cardStyles } from '../../../components/Card';
import { goldSipStyles } from '../styles/goldSip.styles';
import { Icon } from '../../../components/Icon';
import { colors } from '../../../designs/colors';

export const SipBenefitsCard: React.FC = () => {
  const benefits = [
    { id: '1', title: 'Disciplined automated savings', icon: 'check' as const },
    { id: '2', title: 'Average out gold price volatility', icon: 'trendingUp' as const },
    { id: '3', title: 'Pause, edit or cancel anytime', icon: 'shield' as const },
  ];

  return (
    <View style={cardStyles.base}>
      <Text style={{ fontSize: 14, fontWeight: '700', color: colors.slate[900], marginBottom: 12 }}>
        Why Gold SIP?
      </Text>

      {benefits.map((b) => (
        <View key={b.id} style={goldSipStyles.benefitItem}>
          <View style={goldSipStyles.benefitIconBox}>
            <Icon name={b.icon} size={16} color={colors.gold[600]} />
          </View>
          <Text style={goldSipStyles.benefitText}>{b.title}</Text>
        </View>
      ))}
    </View>
  );
};
