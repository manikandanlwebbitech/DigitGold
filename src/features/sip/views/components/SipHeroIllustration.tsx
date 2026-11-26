/**
 * DigitGold - SIP Hero Illustration & Banner Component
 */

import React from 'react';
import { View, Text, Image } from 'react-native';
import { Icon } from '../../../../components/Icon';
import { moderateScale } from '../../../../utils/responsive';
import { imperialColors } from '../../../../designs/imperialTheme';
import { AppImages } from '../../../../assets';
import { goldSipStyles } from '../styles/goldSip.styles';

export const SipHeroIllustration: React.FC = () => {
  return (
    <View>
      {/* Banner Titles */}
      <View style={goldSipStyles.bannerContainer}>
        <Text style={goldSipStyles.bannerEyebrow}>Smart Wealth Building</Text>
        <Text style={goldSipStyles.bannerHeading}>
          Start your monthly Gold Savings
        </Text>
        <Text style={goldSipStyles.bannerDesc}>
          Automate micro-investments into pure 24K digital gold effortlessly.
        </Text>
      </View>

      {/* Hero Illustration Card */}
      <View style={goldSipStyles.heroCard}>
        <View style={goldSipStyles.heroGlowTop} pointerEvents="none" />
        <View style={goldSipStyles.heroGlowBottom} pointerEvents="none" />

        <View style={goldSipStyles.heroImageWrapper}>
          <Image
            source={AppImages.onboarding3}
            style={goldSipStyles.heroImage}
            resizeMode="contain"
          />
        </View>

        <View style={goldSipStyles.perkPill}>
          <Icon
            name="repeat"
            size={moderateScale(16)}
            color={imperialColors.secondary}
          />
          <Text style={goldSipStyles.perkText}>
            Pause, edit, or redeem into jewelry anytime
          </Text>
        </View>
      </View>
    </View>
  );
};
