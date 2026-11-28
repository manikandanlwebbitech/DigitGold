/**
 * DigitGold - Gold Savings Schemes Screen (MVVM - View Layer)
 * Connects Schemes ViewModel to presentation components
 * Displays active scheme types fetched from GET {{baseUrl}}/scheme-types API.
 * Supports "All Plans" and "Active Plans" tabs, pull-to-refresh,
 * and seamless navigation to Plan Details.
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../../assets';
import { Button } from '../../../../components/Button';
import { color } from '../../../../designs/palettes';
import { moderateScale, responsiveFontSize } from '../../../../utils/responsive';
import { useSchemesViewModel } from '../../viewmodels/useSchemesViewModel';
import { schemesStyles } from '../styles/schemes.styles';
import {
  SchemesHeader,
  SchemesRateTicker,
  SchemeCardItem,
  SchemesTrustCard,
  ActivePlanCard,
} from '../components';
import type { GoldSavingsSchemesScreenProps } from '../../../../types/features/schemes';

export type { GoldSavingsSchemesScreenProps } from '../../../../types/features/schemes';

export const GoldSavingsSchemesScreen: React.FC<GoldSavingsSchemesScreenProps> = ({
  onBack,
  onViewRates,
  onSelectPlan,
  onStartScheme,
  onActivePlanPay,
}) => {
  const {
    plans,
    activePlans,
    activeTab,
    setActiveTab,
    liveRate,
    rateChange,
    isRateLoading,
    isRateOffline,
    rateDate,
    isPlansLoading,
    plansError,
    refreshPlans,
    handlePlanPress,
    handleStart,
    handleActivePlanPay,
    handleBack,
  } = useSchemesViewModel({ onBack, onSelectPlan, onStartScheme, onActivePlanPay });

  return (
    <View style={styles.rootContainer}>
      <Image
        source={backgroundImage}
        style={styles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />
      {/* edges top, left, right prevents extra white bottom gap above Bottom Navigation Bar */}
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="dark-content" />

        {/* Screen Header */}
        <SchemesHeader onBack={handleBack} />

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
              refreshing={isPlansLoading}
              onRefresh={() => {
                refreshPlans();
              }}
              tintColor={color.brand.primary}
              colors={[color.brand.primary]}
            />
          }
        >
          {/* Live Market Ticker & Assurance Sub-bar */}
          <SchemesRateTicker
            rate={liveRate}
            change={rateChange}
            isLoading={isRateLoading}
            offline={isRateOffline}
            rateDate={rateDate}
            onPress={onViewRates}
          />

          {/* Plans vs Active Plans Tabs */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[
                styles.tabButton,
                activeTab === 'plans' && styles.tabButtonActive,
              ]}
              onPress={() => setActiveTab('plans')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'plans' && styles.tabTextActive,
                ]}
              >
                All Plans
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.tabButton,
                activeTab === 'active' && styles.tabButtonActive,
              ]}
              onPress={() => setActiveTab('active')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'active' && styles.tabTextActive,
                ]}
              >
                Active Plans ({activePlans.length})
              </Text>
            </TouchableOpacity>
          </View>

          {/* TAB 1: ALL PLANS */}
          {activeTab === 'plans' && (
            <>
              {/* Savings Schemes List */}
              <View style={styles.schemesListWrapper}>
                {isPlansLoading && plans.length === 0 ? (
                  <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={color.brand.primary} />
                    <Text style={styles.loadingText}>Loading scheme types...</Text>
                  </View>
                ) : plans.length > 0 ? (
                  plans.map((plan) => (
                    <SchemeCardItem
                      key={plan.id}
                      plan={plan}
                      onPress={handlePlanPress}
                    />
                  ))
                ) : (
                  <View style={styles.emptyCard}>
                    <Text style={styles.emptyTitle}>No Scheme Types Available</Text>
                    <Text style={styles.emptySubtitle}>
                      {plansError || 'Unable to load scheme types at this time.'}
                    </Text>
                    <TouchableOpacity
                      style={styles.exploreButton}
                      onPress={refreshPlans}
                    >
                      <Text style={styles.exploreButtonText}>Retry</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>

              {/* Value Proposition Trust Card */}
              <SchemesTrustCard />

              {/* Primary Action Button */}
              <Button
                title="Start Gold Scheme Today"
                onPress={handleStart}
                variant="primaryGold"
                iconRight="arrowRight"
                size="lg"
                fullWidth
                style={schemesStyles.startCtaButton}
              />
            </>
          )}

          {/* TAB 2: ACTIVE PLANS */}
          {activeTab === 'active' && (
            <View style={styles.activePlansWrapper}>
              {activePlans.length > 0 ? (
                activePlans.map((activePlan) => (
                  <ActivePlanCard
                    key={activePlan.id}
                    plan={activePlan}
                    onPayNext={(p) => {
                      if (handleActivePlanPay) {
                        handleActivePlanPay(p);
                      } else {
                        handleStart();
                      }
                    }}
                    onPress={(p) => {
                      const matched = plans.find(
                        (pl) =>
                          pl.id === p.planId ||
                          pl.title.toLowerCase().includes(p.title.toLowerCase())
                      );
                      if (matched) {
                        handlePlanPress(matched);
                      } else if (plans.length > 0) {
                        handlePlanPress(plans[0]);
                      }
                    }}
                  />
                ))
              ) : (
                <View style={styles.emptyCard}>
                  <Text style={styles.emptyTitle}>No Active Plans Yet</Text>
                  <Text style={styles.emptySubtitle}>
                    Explore our curated gold savings plans and start accumulating pure gold.
                  </Text>
                  <TouchableOpacity
                    style={styles.exploreButton}
                    onPress={() => setActiveTab('plans')}
                  >
                    <Text style={styles.exploreButtonText}>Explore Plans</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    position: 'relative',
    backgroundColor: 'transparent',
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
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(4),
    paddingBottom: moderateScale(120),
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    borderRadius: moderateScale(14),
    padding: moderateScale(4),
    marginBottom: moderateScale(14),
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  tabButton: {
    flex: 1,
    paddingVertical: moderateScale(9),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: moderateScale(10),
  },
  tabButtonActive: {
    backgroundColor: color.brand.primary,
  },
  tabText: {
    fontSize: responsiveFontSize(13),
    fontWeight: '600',
    color: '#64748B',
  },
  tabTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  schemesListWrapper: {
    gap: moderateScale(10),
    marginBottom: moderateScale(16),
  },
  loadingContainer: {
    paddingVertical: moderateScale(40),
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: moderateScale(12),
    fontSize: responsiveFontSize(13),
    color: '#701A3A',
    fontWeight: '600',
  },
  activePlansWrapper: {
    marginBottom: moderateScale(16),
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(18),
    padding: moderateScale(24),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  emptyTitle: {
    fontSize: responsiveFontSize(16),
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: moderateScale(6),
  },
  emptySubtitle: {
    fontSize: responsiveFontSize(13),
    color: '#64748B',
    textAlign: 'center',
    marginBottom: moderateScale(16),
  },
  exploreButton: {
    backgroundColor: color.brand.primary,
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(20),
  },
  exploreButtonText: {
    fontSize: responsiveFontSize(13),
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

export default GoldSavingsSchemesScreen;
