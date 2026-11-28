/**
 * DigitGold - Home Dashboard Screen (MVVM - View Layer)
 * Implements Image 2 Luxury Silk Ribbon Background, Wine & Gold Palette,
 * Greeting, Live Rate, My Gold Holding, Quick Actions, Active Plan, and Physical Gold conversion banner
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  StatusBar,
  Image,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { color } from '../../../../designs';
import { backgroundImage } from '../../../../assets';
import { spacing, radii, moderateScale, responsiveFontSize } from '../../../../theme';
import { useHomeViewModel } from '../../viewmodels/useHomeViewModel';
import {
  HomeTopHeader,
  LiveGoldRateTicker,
  TotalGoldCard,
  QuickActionGrid,
  ActiveSchemeCard,
  PhysicalGoldBanner,
} from '../components';
import type { HomeScreenProps } from '../../../../types/features/home';

export type { HomeScreenProps } from '../../../../types/features/home';

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const {
    userName,
    rateRows,
    portfolio,
    activeScheme,
    quickActions,
    isRefreshing,
    isRateLoading,
    isRateOffline,
    rateError,
    refreshRate,
    handleQuickAction,
    handleSchemePress,
    handleViewAllSchemes,
    handlePortfolioDetails,
  } = useHomeViewModel({ onNavigate });

  return (
    <View style={styles.rootContainer}>
      {/* Background silk ribbon image covering the whole screen */}
      <Image
        source={backgroundImage}
        style={styles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="dark-content" />

        {/* Persistent Top Header: Hamburger, DigitGold Diamond Logo, Bell, Avatar */}
        <HomeTopHeader
          onMenuPress={() => {}}
          onNotificationPress={() => onNavigate?.('Notifications')}
          onProfilePress={() => handleQuickAction('ProfileSettings')}
        />

        <ScrollView
          style={{ flex: 1 }}
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled={true}
          scrollEventThrottle={16}
          canCancelContentTouches={true}
          bounces={true}
          overScrollMode="always"
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={refreshRate}
              colors={[color.brand.primary]}
              tintColor={color.brand.primary}
            />
          }
        >
          {/* Greeting Section: "Hello Manikandan 👋" & "Track and grow your gold savings." */}
          <View style={styles.greetingSection}>
            <View style={styles.greetingTitleRow}>
              <Text style={styles.greetingHello}>Hello Manikandan 👋</Text>
            </View>
            <Text style={styles.greetingSubtitle}>
              Track and grow your gold savings.
            </Text>
          </View>

          {/* 1. Live Gold Rate Card */}
          <LiveGoldRateTicker
            rows={rateRows}
            isRefreshing={isRefreshing}
            isLoading={isRateLoading}
            offline={isRateOffline}
            error={rateError}
            onPress={() => handleQuickAction('Rates')}
          />

          {/* 2. My Gold Holding Hero Card (12.450 g, 3D Gold Bars, 3 stats) */}
          <TotalGoldCard
            portfolio={portfolio}
            onDetailsPress={handlePortfolioDetails}
          />

          {/* 3. Quick Action Grid (Buy Gold, Track Rate, Redeem / Delivery) */}
          <QuickActionGrid
            actions={quickActions}
            onActionPress={handleQuickAction}
          />

          {/* 4. My Active Plan Card (Due Date, 60% Wine Progress Bar, Pay Now →) */}
          <ActiveSchemeCard
            scheme={activeScheme}
            onPress={handleSchemePress}
            onViewAll={handleViewAllSchemes}
          />

          {/* 5. Convert Your Digital Gold to Physical Gold Banner */}
          <PhysicalGoldBanner
            onPress={() => handleQuickAction('GoldSavingsSchemes')}
          />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    position: 'relative',
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: spacing.md,
    paddingTop: moderateScale(4),
    paddingBottom: moderateScale(120),
  },
  greetingSection: {
    marginTop: moderateScale(6),
    marginBottom: moderateScale(10),
  },
  greetingTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greetingHello: {
    fontSize: responsiveFontSize(24),
    fontWeight: '800',
    color: '#5f112f',
    letterSpacing: -0.4,
  },
  greetingWave: {
    fontSize: responsiveFontSize(22),
  },
  greetingSubtitle: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '500',
    color: '#5f112f',
    marginTop: moderateScale(3),
  },
});
