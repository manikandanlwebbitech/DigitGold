/**
 * DigitGold - Gold History Screen (Responsive)
 */

import React, { useState } from 'react';
import { View, Text, ScrollView, StatusBar, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../assets';
import { historyStyles } from '../styles/history.styles';
import { colors } from '../../../designs/colors';
import { AppHeader } from '../../../components/AppHeader';
import { FilterPillBar } from '../../../components/Tabs';
import { Icon, IconName } from '../../../components/Icon';
import { HistoryChart } from '../components/HistoryChart';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';
import type { Transaction, GoldHistoryScreenProps } from '../../../types/features/history';



const TRANSACTIONS: Transaction[] = [
  { id: '1', type: 'buy', title: 'Buy Gold (Instant)', date: '18 Nov 2027, 02:45 PM', grams: '+0.500 g', amount: '₹5,056', icon: 'plus' },
  { id: '2', type: 'sip', title: 'Monthly Gold SIP', date: '01 Nov 2027, 09:00 AM', grams: '+0.098 g', amount: '₹1,000', icon: 'calendar' },
  { id: '3', type: 'buy', title: 'Buy Gold (Instant)', date: '24 Oct 2027, 06:15 PM', grams: '+1.000 g', amount: '₹10,112', icon: 'plus' },
  { id: '4', type: 'bonus', title: 'Diwali Festive Bonus', date: '20 Oct 2027, 10:00 AM', grams: '+0.020 g', amount: 'FREE', icon: 'sparkle' },
  { id: '5', type: 'sip', title: 'Monthly Gold SIP', date: '01 Oct 2027, 09:00 AM', grams: '+0.100 g', amount: '₹1,000', icon: 'calendar' },
];



export const GoldHistoryScreen: React.FC<GoldHistoryScreenProps> = ({
  onBack,
  onSelectTransaction,
}) => {
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState<'All' | 'Purchases' | 'SIP'>('All');

  const filteredTx = TRANSACTIONS.filter((tx) => {
    if (filter === 'Purchases') return tx.type === 'buy';
    if (filter === 'SIP') return tx.type === 'sip';
    return true;
  });

  return (
    <View style={historyStyles.rootContainer}>
      <Image
        source={backgroundImage}
        style={historyStyles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />
      <View style={[historyStyles.container, { paddingTop: insets.top }]}>
        <StatusBar barStyle="dark-content" />

        {/* Screen Navigation Header */}
        <AppHeader title="Gold History" showBack={true} onBack={onBack} />

      <ScrollView
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled={true}
        showsVerticalScrollIndicator={false}
        bounces={true}
        overScrollMode="always"
        scrollEventThrottle={16}
        canCancelContentTouches={true}
        contentContainerStyle={[
          historyStyles.scrollContent,
          {
            flexGrow: 1,
            paddingBottom: insets.bottom + moderateScale(110),
          },
        ]}
      >
        {/* Category Filter Tabs */}
        <FilterPillBar
          options={[
            { label: 'All', value: 'All' },
            { label: 'Purchases', value: 'Purchases' },
            { label: 'SIP', value: 'SIP' },
          ]}
          selectedValue={filter}
          onSelect={(f) => setFilter(f)}
        />

        {/* Investment Performance Chart Card */}
        <View style={historyStyles.chartCard}>
          <Text style={[historyStyles.totalInvestedLabel, { fontSize: responsiveFontSize(12) }]}>
            Total Invested
          </Text>
          <Text style={[historyStyles.totalInvestedAmount, { fontSize: responsiveFontSize(28) }]}>
            ₹1,24,500
          </Text>

          <HistoryChart />

          {/* Peak Milestone Indicator Tag */}
          <View style={historyStyles.peakPill}>
            <Text style={historyStyles.peakPillText}>2.450 g</Text>
          </View>
        </View>

        {/* Transactions List Section */}
        <View style={{ marginTop: moderateScale(4), gap: moderateScale(10) }}>
          <Text style={{ fontSize: responsiveFontSize(14), fontWeight: '700', color: colors.slate[900], marginBottom: 4 }}>
            Recent Activity
          </Text>

          {filteredTx.map((tx) => (
            <TouchableOpacity
              key={tx.id}
              activeOpacity={0.88}
              onPress={() => onSelectTransaction?.(tx.id)}
              style={historyStyles.transactionCard}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1, paddingRight: 8 }}>
                <View style={historyStyles.txIconBox}>
                  <Icon name={tx.icon} size={moderateScale(18)} color={colors.gold[600]} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text numberOfLines={1} style={[historyStyles.txTitle, { fontSize: responsiveFontSize(13) }]}>
                    {tx.title}
                  </Text>
                  <Text numberOfLines={1} style={[historyStyles.txDate, { fontSize: responsiveFontSize(11) }]}>
                    {tx.date}
                  </Text>
                </View>
              </View>

              <View style={{ alignItems: 'flex-end' }}>
                <Text style={[historyStyles.txGrams, { fontSize: responsiveFontSize(14) }]}>{tx.grams}</Text>
                <Text style={[historyStyles.txAmount, { fontSize: responsiveFontSize(11) }]}>{tx.amount}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  </View>
);
};
