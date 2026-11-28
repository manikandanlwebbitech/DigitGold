/**
 * DigitGold - Wedding Plan Goal Detail Screen (Responsive)
 */

import React from 'react';
import { View, Text, ScrollView, StatusBar, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../assets';
import { goalsStyles } from '../styles/goals.styles';
import { colors } from '../../../designs/colors';
import { Header } from '../../../components/Header';
import { Button } from '../../../components/Button';
import { ProgressBar } from '../../../components/ProgressBar';
import { Icon, IconName } from '../../../components/Icon';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';
import type { WeddingPlanDetailScreenProps, StatItemConfig } from '../../../types/features/goals';





export const WeddingPlanDetailScreen: React.FC<WeddingPlanDetailScreenProps> = ({
  onBack,
  onAddGold,
  onEditPlan,
}) => {
  const insets = useSafeAreaInsets();

  const stats: StatItemConfig[] = [
    { id: '1', label: 'Target Date', value: 'Nov 2027', icon: 'calendar' },
    { id: '2', label: 'Monthly Contribution', value: '₹2,000', icon: 'rupee' },
    { id: '3', label: 'Estimated Value', value: '₹32,358', icon: 'shield' },
    { id: '4', label: 'Accumulated Gold', value: '3.200 g', icon: 'ring' },
  ];

  return (
    <View style={goalsStyles.rootContainer}>
      <Image
        source={backgroundImage}
        style={goalsStyles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />
      <View style={goalsStyles.container}>
        <StatusBar barStyle="light-content" />

        {/* Dark Navy Header Section with Safe Area Top */}
        <View style={[goalsStyles.detailHeroOverlay, { paddingTop: insets.top }]}>
        <Header
          title="Goal Details"
          variant="transparent"
          dark={true}
          showBack
          onBackPress={onBack}
          rightIcon="edit"
          onRightPress={onEditPlan}
        />

        <View style={{ marginTop: moderateScale(6), paddingHorizontal: moderateScale(4) }}>
          <Text style={{ fontSize: responsiveFontSize(24), fontWeight: '800', color: colors.common.white, letterSpacing: -0.3 }}>
            Wedding Plan
          </Text>
          <Text style={{ fontSize: responsiveFontSize(13), color: colors.slate[300], marginTop: 4 }}>
            Save for your special day 💕
          </Text>
        </View>
      </View>

      {/* Main Content White Rounded Sheet */}
      <View style={goalsStyles.detailSheetCard}>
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
            paddingBottom: insets.bottom + moderateScale(110),
          }}
        >
          {/* Progress Section */}
          <View style={{ marginBottom: moderateScale(20) }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
              <Text style={{ fontSize: responsiveFontSize(12), fontWeight: '600', color: colors.slate[500] }}>Progress</Text>
              <Text style={{ fontSize: responsiveFontSize(18), fontWeight: '800', color: colors.slate[900] }}>64%</Text>
            </View>

            <ProgressBar progress={64} showPercentage={false} height={10} variant="amber" />

            <View style={{ alignItems: 'center', marginTop: 8 }}>
              <Text style={{ fontSize: responsiveFontSize(13), fontWeight: '700', color: colors.slate[700] }}>
                3.2 g <Text style={{ fontWeight: '400', color: colors.slate[400] }}>/ 5 g</Text>
              </Text>
            </View>
          </View>

          {/* Stats Breakdown List */}
          <View style={{ gap: moderateScale(14) }}>
            {stats.map((s) => (
              <View key={s.id} style={goalsStyles.statRowItem}>
                <View style={goalsStyles.statIconBox}>
                  <Icon name={s.icon} size={moderateScale(20)} color={colors.gold[600]} />
                </View>
                <View>
                  <Text style={goalsStyles.statLabel}>{s.label}</Text>
                  <Text style={goalsStyles.statValue}>{s.value}</Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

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
          title="Add Gold to Goal"
          variant="primaryGold"
          iconLeft="plus"
          fullWidth
          onPress={onAddGold || onBack}
        />
      </View>
    </View>
  </View>
);
};
