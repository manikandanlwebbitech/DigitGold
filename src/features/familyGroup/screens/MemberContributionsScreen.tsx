/**
 * DigitGold - Member Contributions & Chart Screen (Responsive)
 */

import React, { useState } from 'react';
import { View, Text, ScrollView, StatusBar, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../assets';
import { familyGroupStyles } from '../styles/familyGroup.styles';
import { colors } from '../../../designs/colors';
import { AppHeader } from '../../../components/AppHeader';
import { Button } from '../../../components/Button';
import { SegmentedControl } from '../../../components/Tabs';
import { ContributionsDonutChart } from '../components/ContributionsDonutChart';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';
import type { ContributionEntry, MemberContributionsScreenProps } from '../../../types/features/familyGroup';



const CONTRIBUTIONS: ContributionEntry[] = [
  { id: '1', name: 'Appa', percentage: '32%', color: colors.members.appa, grams: '4.000 g' },
  { id: '2', name: 'Amma', percentage: '24%', color: colors.members.amma, grams: '3.000 g' },
  { id: '3', name: 'Anna', percentage: '20%', color: colors.members.anna, grams: '2.500 g' },
  { id: '4', name: 'Akka', percentage: '16%', color: colors.members.akka, grams: '2.000 g' },
  { id: '5', name: 'You (Priya)', percentage: '8%', color: colors.members.you, grams: '0.950 g' },
];



export const MemberContributionsScreen: React.FC<MemberContributionsScreenProps> = ({
  onBack,
  onContributeGold,
}) => {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<'Members' | 'Activity'>('Members');

  return (
    <View style={familyGroupStyles.rootContainer}>
      <Image
        source={backgroundImage}
        style={familyGroupStyles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />
      <View style={[familyGroupStyles.container, { paddingTop: insets.top }]}>
        <StatusBar barStyle="dark-content" />

        {/* Screen Header */}
        <AppHeader title="Contributions" showBack={true} onBack={onBack} />

      <ScrollView
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled={true}
        showsVerticalScrollIndicator={false}
        bounces={true}
        overScrollMode="always"
        scrollEventThrottle={16}
        canCancelContentTouches={true}
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: moderateScale(20),
          paddingTop: moderateScale(12),
          paddingBottom: insets.bottom + moderateScale(110),
        }}
      >
        {/* Toggle Tabs: Members vs Activity */}
        <SegmentedControl
          options={[
            { label: 'Members', value: 'Members' },
            { label: 'Activity', value: 'Activity' },
          ]}
          selectedValue={tab}
          onSelect={(t) => setTab(t)}
          style={{ maxWidth: 300, alignSelf: 'center', marginBottom: moderateScale(16) }}
        />

        {tab === 'Members' ? (
          <View>
            {/* SVG Donut Chart */}
            <ContributionsDonutChart totalGrams={12.45} />

            {/* Member Percentages Legend */}
            <View style={{ marginTop: moderateScale(20), gap: moderateScale(10) }}>
              {CONTRIBUTIONS.map((item) => (
                <View key={item.id} style={familyGroupStyles.legendItemRow}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={[familyGroupStyles.legendDot, { backgroundColor: item.color }]} />
                    <Text style={{ fontSize: responsiveFontSize(13), fontWeight: '600', color: colors.slate[800] }}>
                      {item.name}
                    </Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <Text style={{ fontSize: responsiveFontSize(12), color: colors.slate[400] }}>{item.grams}</Text>
                    <Text style={{ fontSize: responsiveFontSize(13), fontWeight: '700', color: colors.slate[900] }}>
                      {item.percentage}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ) : (
          /* Activity Feed View */
          <View style={{ marginTop: moderateScale(12), gap: moderateScale(12) }}>
            <View style={{ padding: moderateScale(14), backgroundColor: colors.slate[50], borderRadius: 16 }}>
              <Text style={{ fontSize: responsiveFontSize(13), fontWeight: '700', color: colors.slate[800] }}>Appa added 1.000 g</Text>
              <Text style={{ fontSize: responsiveFontSize(11), color: colors.slate[400], marginTop: 2 }}>Yesterday at 4:30 PM</Text>
            </View>
            <View style={{ padding: moderateScale(14), backgroundColor: colors.slate[50], borderRadius: 16 }}>
              <Text style={{ fontSize: responsiveFontSize(13), fontWeight: '700', color: colors.slate[800] }}>You added 0.500 g</Text>
              <Text style={{ fontSize: responsiveFontSize(11), color: colors.slate[400], marginTop: 2 }}>14 Nov 2027 at 11:15 AM</Text>
            </View>
            <View style={{ padding: moderateScale(14), backgroundColor: colors.slate[50], borderRadius: 16 }}>
              <Text style={{ fontSize: responsiveFontSize(13), fontWeight: '700', color: colors.slate[800] }}>Amma added 0.750 g</Text>
              <Text style={{ fontSize: responsiveFontSize(11), color: colors.slate[400], marginTop: 2 }}>10 Nov 2027 at 08:20 PM</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Fixed Bottom Action with Safe Bottom Inset */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: colors.surface.card,
          paddingHorizontal: moderateScale(20),
          paddingTop: moderateScale(12),
          paddingBottom: Math.max(insets.bottom, moderateScale(14)),
          borderTopWidth: 1,
          borderTopColor: colors.slate[100],
        }}
      >
        <Button
          title="Contribute Gold to Pool"
          variant="primaryGold"
          iconLeft="plus"
          fullWidth
          onPress={onContributeGold || onBack}
        />
      </View>
    </View>
  </View>
);
};
