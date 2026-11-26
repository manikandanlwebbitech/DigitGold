/**
 * DigitGold - Plan Details Screen (MVVM - View Layer)
 * Implements reference UI:
 * - App background image with transparent safe area
 * - Header: Back arrow + "Plan Details" + Bell icon
 * - Hero banner with gold jewellery image and "Popular" pill badge
 * - Plan Title, savings subtitle, description
 * - 3-Column Metrics Card: Duration, Monthly Savings, Total Value
 * - Plan Highlights with guaranteed gold value checkmarks
 * - Bonus Gift Card: "Perfect for your jewellery dreams!"
 * - Primary CTA: "Start This Plan →" leading to Buy Gold estimate category page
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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { backgroundImage, AppImages } from '../../../../assets';
import { Icon } from '../../../../components/Icon';
import { AppHeader } from '../../../../components/AppHeader';
import { color } from '../../../../designs/palettes';
import { moderateScale, responsiveFontSize } from '../../../../utils/responsive';
import { SAVINGS_SCHEMES_LIST, GoldSavingsPlan } from '../../models/schemes.model';

export interface PlanDetailsScreenProps {
  plan?: GoldSavingsPlan;
  onBack?: () => void;
  onStartPlan?: (plan: GoldSavingsPlan) => void;
}

export const PlanDetailsScreen: React.FC<PlanDetailsScreenProps> = ({
  plan: propPlan,
  onBack,
  onStartPlan,
}) => {
  // Fallback to Plan 1 if not passed
  const plan = propPlan || SAVINGS_SCHEMES_LIST[0];

  const duration = plan.duration || '2 Months';
  const monthlySavings = plan.monthlySavings || '₹3,620';
  const totalValue = plan.totalValue || '₹7,240';
  const savingsSubtitle = plan.savingsSubtitle || `Save ${totalValue} in ${duration}`;
  const description =
    plan.description ||
    'A simple and smart plan to buy beautiful gold ornaments with zero making charges.';
  const highlights = plan.highlights || [
    'Guaranteed gold value',
    'Flexible monthly payments',
    'Track your progress anytime',
  ];
  const popularTag = plan.popularTag || 'Popular';
  const heroBannerText = plan.heroBannerText || 'Perfect for your jewellery dreams!';

  const handleStart = () => {
    if (onStartPlan) {
      onStartPlan(plan);
    }
  };

  return (
    <View style={styles.rootContainer}>
      <Image
        source={backgroundImage}
        style={styles.bgImage}
        resizeMode="cover"
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="dark-content" />

        {/* Top Header: ← Plan Details + Bell / Avatar */}
        <AppHeader
          title="Plan Details"
          showBack={true}
          onBack={onBack}
        />

        <ScrollView
          style={{ flex: 1 }}
          nestedScrollEnabled
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          bounces={true}
        >
          {/* 1. Hero Jewellery Image Card with Popular Badge */}
          <View style={styles.heroCard}>
            <Image
              source={plan.image || AppImages.onboarding1}
              style={styles.heroImage}
              resizeMode="cover"
            />
            {/* Top Right Popular Pill */}
            <View style={styles.popularBadge}>
              <Text style={styles.popularBadgeText}>{popularTag}</Text>
            </View>
          </View>

          {/* 2. Plan Title, Subtitle, Description Card */}
          <View style={styles.detailsCard}>
            <Text style={styles.planTitle}>{plan.title}</Text>

            <View style={styles.savingsRow}>
              <Icon name="sparkle" size={moderateScale(15)} color="#EAB308" />
              <Text style={styles.savingsSubtitle}>{savingsSubtitle}</Text>
            </View>

            <Text style={styles.descriptionText}>{description}</Text>

            {/* 3. 3-Column Metrics Card */}
            <View style={styles.metricsBox}>
              <View style={styles.metricCol}>
                <View style={styles.metricIconCircle}>
                  <Icon name="calendar" size={moderateScale(15)} color="#701A3A" />
                </View>
                <Text style={styles.metricLabel}>Duration</Text>
                <Text style={styles.metricValue}>{duration}</Text>
              </View>

              <View style={styles.metricDivider} />

              <View style={styles.metricCol}>
                <View style={styles.metricIconCircle}>
                  <Icon name="cart" size={moderateScale(15)} color="#701A3A" />
                </View>
                <Text style={styles.metricLabel}>Monthly Savings</Text>
                <Text style={styles.metricValue}>{monthlySavings}</Text>
              </View>

              <View style={styles.metricDivider} />

              <View style={styles.metricCol}>
                <View style={styles.metricIconCircleGold}>
                  <Icon name="diamond" size={moderateScale(15)} color="#CA8A04" />
                </View>
                <Text style={styles.metricLabel}>Total Value</Text>
                <Text style={styles.metricValue}>{totalValue}</Text>
              </View>
            </View>

            {/* 4. Plan Highlights */}
            <View style={styles.highlightsSection}>
              <Text style={styles.highlightsHeader}>Plan Highlights</Text>
              <View style={styles.highlightsList}>
                {highlights.map((highlight, index) => (
                  <View key={index} style={styles.highlightItem}>
                    <View style={styles.checkCircle}>
                      <Icon name="check" size={moderateScale(12)} color="#CA8A04" />
                    </View>
                    <Text style={styles.highlightText}>{highlight}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* 5. Decorative Gift / Bonus Banner */}
            <View style={styles.giftBanner}>
              <View style={styles.giftLeft}>
                <View style={styles.giftIconBox}>
                  <Icon name="sparkle" size={moderateScale(18)} color="#FED987" />
                </View>
                <Text style={styles.giftText}>{heroBannerText}</Text>
              </View>

              <View style={styles.giftRightBox}>
                <Icon name="diamond" size={moderateScale(28)} color="#FED987" />
              </View>
            </View>
          </View>

          {/* 6. Primary Action Button */}
          <TouchableOpacity
            style={styles.ctaButton}
            onPress={handleStart}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Start This Plan"
          >
            <Text style={styles.ctaButtonText}>Start This Plan</Text>
            <Icon name="arrowRight" size={moderateScale(18)} color="#FFFFFF" />
          </TouchableOpacity>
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
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(4),
    paddingBottom: moderateScale(90),
  },
  heroCard: {
    width: '100%',
    height: moderateScale(180),
    borderRadius: moderateScale(20),
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#3B0A1A',
    marginBottom: moderateScale(12),
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  popularBadge: {
    position: 'absolute',
    top: moderateScale(12),
    right: moderateScale(12),
    backgroundColor: '#FEF08A',
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(5),
    borderRadius: moderateScale(12),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  popularBadgeText: {
    fontSize: responsiveFontSize(11.5),
    fontWeight: '800',
    color: '#713F12',
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(20),
    padding: moderateScale(16),
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#54122C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: moderateScale(16),
  },
  planTitle: {
    fontSize: responsiveFontSize(20),
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.3,
  },
  savingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
    marginTop: moderateScale(6),
    marginBottom: moderateScale(8),
  },
  savingsSubtitle: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '700',
    color: '#701A3A',
  },
  descriptionText: {
    fontSize: responsiveFontSize(13),
    color: '#64748B',
    lineHeight: moderateScale(18),
    marginBottom: moderateScale(14),
  },
  metricsBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FAF5FF',
    borderRadius: moderateScale(14),
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(10),
    borderWidth: 1,
    borderColor: '#F3E8FF',
    marginBottom: moderateScale(16),
  },
  metricCol: {
    flex: 1,
    alignItems: 'center',
  },
  metricIconCircle: {
    width: moderateScale(28),
    height: moderateScale(28),
    borderRadius: moderateScale(14),
    backgroundColor: '#F3E8FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(4),
  },
  metricIconCircleGold: {
    width: moderateScale(28),
    height: moderateScale(28),
    borderRadius: moderateScale(14),
    backgroundColor: '#FEF9C3',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(4),
  },
  metricLabel: {
    fontSize: responsiveFontSize(10.5),
    color: '#64748B',
    marginBottom: moderateScale(2),
  },
  metricValue: {
    fontSize: responsiveFontSize(13),
    fontWeight: '800',
    color: '#0F172A',
  },
  metricDivider: {
    width: 1,
    height: moderateScale(30),
    backgroundColor: '#E9D5FF',
  },
  highlightsSection: {
    marginBottom: moderateScale(16),
  },
  highlightsHeader: {
    fontSize: responsiveFontSize(14.5),
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: moderateScale(10),
  },
  highlightsList: {
    gap: moderateScale(8),
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
  },
  checkCircle: {
    width: moderateScale(18),
    height: moderateScale(18),
    borderRadius: moderateScale(9),
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightText: {
    fontSize: responsiveFontSize(13),
    color: '#334155',
    fontWeight: '500',
  },
  giftBanner: {
    backgroundColor: '#4E0624',
    borderRadius: moderateScale(14),
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  giftLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
    flex: 1,
  },
  giftIconBox: {
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: moderateScale(16),
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  giftText: {
    fontSize: responsiveFontSize(13),
    fontWeight: '700',
    color: '#FFFFFF',
    flex: 1,
  },
  giftRightBox: {
    marginLeft: moderateScale(8),
  },
  ctaButton: {
    backgroundColor: color.brand.primary,
    height: moderateScale(52),
    borderRadius: moderateScale(26),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(8),
    shadowColor: '#54122C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  ctaButtonText: {
    fontSize: responsiveFontSize(16),
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },
});

export default PlanDetailsScreen;
