/**
 * DigitGold - Festival Plans Screen (Responsive)
 */

import React from 'react';
import { View, Text, ScrollView, StatusBar, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../assets';
import { festivalStyles } from '../styles/festival.styles';
import { colors } from '../../../designs/colors';
import { Header } from '../../../components/Header';
import { Button } from '../../../components/Button';
import { ProgressBar } from '../../../components/ProgressBar';
import { Icon } from '../../../components/Icon';
import { FestivalHeroBanner } from '../components/FestivalHeroBanner';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';
import type { FestivalPlansScreenProps } from '../../../types/features/festival';



export const FestivalPlansScreen: React.FC<FestivalPlansScreenProps> = ({
  onBack,
  onDepositGold,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={festivalStyles.rootContainer}>
      <Image
        source={backgroundImage}
        style={festivalStyles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />
      <View style={festivalStyles.container}>
        <StatusBar barStyle="light-content" />

        {/* Top Header with Safe Top */}
        <View style={{ paddingTop: insets.top, backgroundColor: 'transparent' }}>
          <Header
            title="Festival Plans"
            variant="transparent"
            dark={true}
            showBack
            onBackPress={onBack}
          />
        </View>

      {/* Festive Hero Visual Section */}
      <View style={festivalStyles.heroBanner}>
        <FestivalHeroBanner />
        <Text style={festivalStyles.heroTitle}>Diwali Savings</Text>
        <Text style={festivalStyles.heroSubtitle}>Light up your celebrations with gold ✨</Text>
      </View>

      {/* Main Content White Rounded Sheet */}
      <View style={festivalStyles.sheetContainer}>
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
          <View style={{ marginBottom: moderateScale(16) }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
              <Text style={{ fontSize: responsiveFontSize(12), fontWeight: '600', color: colors.slate[500] }}>Progress</Text>
              <Text style={{ fontSize: responsiveFontSize(20), fontWeight: '800', color: colors.slate[900] }}>50%</Text>
            </View>

            <ProgressBar progress={50} showPercentage={false} height={10} variant="amber" />

            <View style={{ alignItems: 'center', marginTop: 8 }}>
              <Text style={{ fontSize: responsiveFontSize(13), fontWeight: '700', color: colors.slate[800] }}>
                ₹25,000 <Text style={{ fontWeight: '400', color: colors.slate[400] }}>/ ₹50,000</Text>
              </Text>
            </View>
          </View>

          {/* Festive Bonus Card */}
          <View style={festivalStyles.bonusBadgeBox}>
            <Icon name="sparkle" size={moderateScale(24)} color={colors.gold[600]} />
            <View style={{ flex: 1 }}>
              <Text style={festivalStyles.bonusTitle}>Extra 2% Festive Bonus</Text>
              <Text style={festivalStyles.bonusSubtitle}>
                Get bonus gold credited directly on every deposit before Diwali!
              </Text>
            </View>
          </View>

          {/* Upcoming Auspicious Dates */}
          <View style={{ marginTop: moderateScale(20) }}>
            <Text style={{ fontSize: responsiveFontSize(14), fontWeight: '700', color: colors.slate[900], marginBottom: 12 }}>
              Upcoming Auspicious Dates
            </Text>

            <View style={{ gap: moderateScale(10) }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: colors.slate[100] }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <Icon name="calendar" size={moderateScale(16)} color={colors.gold[600]} />
                  <Text style={{ fontSize: responsiveFontSize(13), fontWeight: '600', color: colors.slate[800] }}>Dhanteras</Text>
                </View>
                <Text style={{ fontSize: responsiveFontSize(12), fontWeight: '600', color: colors.gold[700] }}>Nov 10, 2027</Text>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: colors.slate[100] }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <Icon name="calendar" size={moderateScale(16)} color={colors.gold[600]} />
                  <Text style={{ fontSize: responsiveFontSize(13), fontWeight: '600', color: colors.slate[800] }}>Diwali Muhurat</Text>
                </View>
                <Text style={{ fontSize: responsiveFontSize(12), fontWeight: '600', color: colors.gold[700] }}>Nov 12, 2027</Text>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 6 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <Icon name="calendar" size={moderateScale(16)} color={colors.gold[600]} />
                  <Text style={{ fontSize: responsiveFontSize(13), fontWeight: '600', color: colors.slate[800] }}>Akshaya Tritiya</Text>
                </View>
                <Text style={{ fontSize: responsiveFontSize(12), fontWeight: '600', color: colors.gold[700] }}>May 07, 2028</Text>
              </View>
            </View>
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
          title="Deposit Gold for Diwali"
          variant="primaryGold"
          iconRight="chevronRight"
          fullWidth
          onPress={onDepositGold || onBack}
        />
      </View>
    </View>
  </View>
);
};
