/**
 * DigitGold - Gold SIP Screen (MVVM - View Layer)
 * Connects Gold SIP ViewModel to presentation components
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../../assets';
import { Icon } from '../../../../components/Icon';
import { Button } from '../../../../components/Button';
import { moderateScale } from '../../../../utils/responsive';
import { imperialColors } from '../../../../designs/imperialTheme';
import { useGoldSipViewModel } from '../../viewmodels/useGoldSipViewModel';
import { goldSipStyles } from '../styles/goldSip.styles';
import {
  GoldSipHeader,
  LiveRateSubBadge,
  SipHeroIllustration,
  FrequencySelectorTabs,
  SipAmountCard,
  AutoDebitDateCard,
  ProjectionCalculatorCard,
} from '../components';
import type { GoldSipScreenProps } from '../../../../types/features/sip';

export type { GoldSipScreenProps } from '../../../../types/features/sip';

export const GoldSipScreen: React.FC<GoldSipScreenProps> = ({
  onBack,
  onStartSip,
}) => {
  const {
    frequency,
    setFrequency,
    amountStr,
    presets,
    cycleDate,
    liveRate,
    projectedGrams,
    projectedRupees,
    handleSelectPreset,
    handleAmountChange,
    handleChangeCycleDate,
    handleStart,
    handleBack,
  } = useGoldSipViewModel({ onStartSip, onBack });

  return (
    <View style={goldSipStyles.rootContainer}>
      <Image
        source={backgroundImage}
        style={goldSipStyles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />
      <SafeAreaView style={goldSipStyles.safeArea}>
        <StatusBar barStyle="dark-content" />

        {/* Header */}
        <GoldSipHeader onBack={handleBack} />

        <ScrollView
          style={{ flex: 1 }}
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled={true}
          scrollEventThrottle={16}
          canCancelContentTouches={true}
          bounces={true}
          overScrollMode="always"
          contentContainerStyle={goldSipStyles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Live Rate Indicator Sub Badge */}
          <LiveRateSubBadge rate={liveRate} />

          {/* Hero Visual Banner */}
          <SipHeroIllustration />

          {/* Frequency Selector Tabs */}
          <FrequencySelectorTabs
            frequency={frequency}
            onFrequencyChange={setFrequency}
          />

          {/* Amount Input with Presets */}
          <SipAmountCard
            amountStr={amountStr}
            presets={presets}
            onAmountChange={handleAmountChange}
            onSelectPreset={handleSelectPreset}
          />

          {/* Auto Debit Date Selector */}
          <AutoDebitDateCard
            cycleDate={cycleDate}
            onChangeDate={handleChangeCycleDate}
          />

          {/* 12-Month Projection Calculator Card */}
          <ProjectionCalculatorCard
            projectedGrams={projectedGrams}
            projectedRupees={projectedRupees}
          />

          {/* Primary Action Button */}
          <Button
            title="Start Gold SIP"
            onPress={handleStart}
            variant="primaryGold"
            iconRight="arrowRight"
            size="lg"
            fullWidth
            style={goldSipStyles.startSipButton}
          />

          {/* Auto-Debit Footnote */}
          <View style={goldSipStyles.autoDebitFootnote}>
            <Icon
              name="shield"
              size={moderateScale(14)}
              color={imperialColors.secondary}
            />
            <Text style={goldSipStyles.autoDebitText}>
              Auto-debit via UPI autopay or NetBanking. Zero penalty on missed dates or cancellation.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};
