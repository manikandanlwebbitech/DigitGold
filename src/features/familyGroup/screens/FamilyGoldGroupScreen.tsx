/**
 * DigitGold - Family Gold Group Screen (Responsive)
 */

import React from 'react';
import { View, Text, ScrollView, StatusBar, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../assets';
import { familyGroupStyles } from '../styles/familyGroup.styles';
import { cardStyles } from '../../../components/Card';
import { colors } from '../../../designs/colors';
import { AppHeader } from '../../../components/AppHeader';
import { Button } from '../../../components/Button';
import { Avatar } from '../../../components/Avatar';
import { ProgressBar } from '../../../components/ProgressBar';
import { Icon } from '../../../components/Icon';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';
import type { MemberItem, FamilyGoldGroupScreenProps } from '../../../types/features/familyGroup';



const MEMBERS: MemberItem[] = [
  { id: '1', name: 'Appa', grams: '4.000 g', initials: 'AP' },
  { id: '2', name: 'Amma', grams: '3.000 g', initials: 'AM' },
  { id: '3', name: 'Anna', grams: '2.500 g', initials: 'AN' },
  { id: '4', name: 'Akka', grams: '2.000 g', initials: 'AK' },
  { id: '5', name: 'You (Priya)', grams: '0.950 g', initials: 'ME' },
];



export const FamilyGoldGroupScreen: React.FC<FamilyGoldGroupScreenProps> = ({
  onBack,
  onViewContributions,
  onInviteMember,
}) => {
  const insets = useSafeAreaInsets();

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
        <AppHeader
          title="Family Group"
          showBack={true}
          onBack={onBack}
        />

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
          familyGroupStyles.scrollContent,
          {
            flexGrow: 1,
            paddingBottom: insets.bottom + moderateScale(110),
          },
        ]}
      >
        {/* Family Hero Avatar & Title */}
        <View style={familyGroupStyles.heroSection}>
          <Avatar size="goldRing" name="Family Gold" />
          <Text style={[familyGroupStyles.groupTitle, { fontSize: responsiveFontSize(17) }]}>
            Our Family Wedding Savings
          </Text>
          <View style={familyGroupStyles.membersActiveRow}>
            <Text style={{ fontSize: responsiveFontSize(12), color: colors.slate[500], fontWeight: '500' }}>
              5 Members
            </Text>
            <View style={familyGroupStyles.activeDot} />
            <Text style={{ fontSize: responsiveFontSize(12), color: colors.status.success, fontWeight: '600' }}>
              Active
            </Text>
          </View>
        </View>

        {/* Gold-Tinted Summary Card */}
        <View style={[cardStyles.goldTintedCard, { width: '100%', marginTop: moderateScale(12) }]}>
          <View style={{ alignItems: 'center', paddingBottom: 10 }}>
            <Text style={{ fontSize: responsiveFontSize(12), color: colors.slate[600], fontWeight: '500' }}>
              Total Family Gold
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4, marginTop: 4 }}>
              <Text style={{ fontSize: responsiveFontSize(28), fontWeight: '800', color: colors.slate[900], letterSpacing: -0.5 }}>
                12.450
              </Text>
              <Text style={{ fontSize: responsiveFontSize(18), fontWeight: '700', color: colors.slate[800] }}>g</Text>
            </View>
            <Text style={{ fontSize: responsiveFontSize(12), color: colors.slate[500], marginTop: 2 }}>
              ≈ ₹1,24,500
            </Text>
          </View>

          <View style={{ paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F5E2BE' }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
              <Text style={{ fontSize: responsiveFontSize(12), fontWeight: '700', color: colors.slate[800] }}>Goal: 20 g</Text>
              <Text style={{ fontSize: responsiveFontSize(12), fontWeight: '800', color: colors.gold[700] }}>62%</Text>
            </View>
            <ProgressBar progress={62} showPercentage={false} height={8} variant="darkAmber" />
          </View>
        </View>

        {/* View Contributions Card Shortcut */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onViewContributions}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            backgroundColor: colors.slate[50],
            borderWidth: 1,
            borderColor: colors.slate[200],
            borderRadius: moderateScale(16),
            padding: moderateScale(12),
            marginTop: moderateScale(16),
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Icon name="goals" size={moderateScale(20)} color={colors.gold[600]} />
            <Text style={{ fontSize: responsiveFontSize(13), fontWeight: '700', color: colors.slate[800] }}>
              View Member Contributions & Chart
            </Text>
          </View>
          <Icon name="chevronRight" size={moderateScale(16)} color={colors.slate[400]} />
        </TouchableOpacity>

        {/* Members Breakdown List */}
        <View style={{ width: '100%', marginTop: moderateScale(20) }}>
          <Text style={{ fontSize: responsiveFontSize(12), fontWeight: '700', color: colors.slate[400], textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Members ({MEMBERS.length})
          </Text>

          {MEMBERS.map((member) => (
            <View key={member.id} style={familyGroupStyles.memberItemRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Avatar size="sm" name={member.initials} />
                <Text style={[familyGroupStyles.memberName, { fontSize: responsiveFontSize(14) }]}>
                  {member.name}
                </Text>
              </View>
              <Text style={[familyGroupStyles.memberGrams, { fontSize: responsiveFontSize(14) }]}>
                {member.grams}
              </Text>
            </View>
          ))}
        </View>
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
          title="Invite Family Member"
          variant="primaryGold"
          iconLeft="plus"
          fullWidth
          onPress={onInviteMember || onBack}
        />
      </View>
    </View>
  </View>
);
};
