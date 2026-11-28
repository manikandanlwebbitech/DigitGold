import React from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGoldRates } from '../hooks/useGoldRates';
import type { DailyRateRow } from '../services/ratesApi';
import { formatChange, formatDate, formatINR, formatIST, getTodayISTDate } from '../utils/format';

export interface RatesScreenProps {
  onBack: () => void;
}

interface RateCardProps {
  title: string;
  value: number;
  previousValue?: number;
  unit: string;
}

const RateCard: React.FC<RateCardProps> = ({ title, value, previousValue, unit }) => {
  const change = previousValue === undefined ? null : formatChange(value, previousValue);
  const tone = change?.direction === 'up'
    ? styles.changeUp
    : change?.direction === 'down'
      ? styles.changeDown
      : styles.changeSame;

  return (
    <View style={styles.rateCard}>
      <Text style={styles.rateTitle}>{title}</Text>
      <Text style={styles.rateAmount}>{formatINR(value)}</Text>
      <Text style={styles.rateUnit}>{unit}</Text>
      {change ? (
        <Text style={[styles.changeText, tone]}>
          {change.amount} ({change.percent})
        </Text>
      ) : (
        <Text style={styles.noChange}>No previous rate</Text>
      )}
    </View>
  );
};

const LoadingSkeleton: React.FC = () => (
  <View style={styles.rateGrid}>
    {[0, 1, 2, 3].map((key) => (
      <View key={key} style={styles.skeletonCard}>
        <View style={styles.skeletonShort} />
        <View style={styles.skeletonLong} />
        <View style={styles.skeletonShort} />
        <View style={styles.skeletonMedium} />
      </View>
    ))}
  </View>
);

export const RatesScreen: React.FC<RatesScreenProps> = ({ onBack }) => {
  const { rates, loading, refreshing, offline, error, refresh } = useGoldRates();
  const latest = rates?.rows[rates.rows.length - 1];
  const previous = rates && rates.rows.length > 1
    ? rates.rows[rates.rows.length - 2]
    : undefined;
  const isOutdated = latest !== undefined && latest.date !== getTodayISTDate();
  const lastSeven = rates?.rows.slice(-7).reverse() || [];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity
          onPress={onBack}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text style={styles.backText}>{'‹'}</Text>
        </TouchableOpacity>
        <View style={styles.headerCopy}>
          <Text style={styles.headerTitle}>Today's Rates</Text>
          {latest ? (
            <Text style={styles.headerDate}>{formatDate(latest.date)}</Text>
          ) : null}
          {rates ? (
            <Text style={styles.updatedText}>Last updated: {formatIST(rates.updatedAt)}</Text>
          ) : null}
        </View>
        {refreshing ? <ActivityIndicator color="#A16207" /> : null}
      </View>

      <ScrollView
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled={true}
        scrollEventThrottle={16}
        canCancelContentTouches={true}
        bounces={true}
        overScrollMode="always"
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            colors={['#A16207']}
            tintColor="#A16207"
          />
        }
      >
        {isOutdated ? (
          <View style={styles.outdatedBanner}>
            <Text style={styles.outdatedText}>Data may be outdated</Text>
          </View>
        ) : null}
        {offline && rates ? (
          <View style={styles.offlineBanner}>
            <Text style={styles.offlineText}>Offline - showing the last saved rates</Text>
          </View>
        ) : null}

        {loading && !rates ? (
          <LoadingSkeleton />
        ) : error && !rates ? (
          <View style={styles.errorCard}>
            <Text style={styles.errorTitle}>Rates unavailable</Text>
            <Text style={styles.errorMessage}>{error}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={() => void refresh()}>
              <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : latest ? (
          <>
            <View style={styles.latestRow}>
              <Text style={styles.sectionTitle}>Market rates</Text>
              <View style={[styles.basisBadge, latest.basis === 'recorded' ? styles.recordedBadge : styles.backfilledBadge]}>
                <Text style={[styles.basisText, latest.basis === 'recorded' ? styles.recordedText : styles.backfilledText]}>
                  {latest.basis === 'recorded' ? 'Recorded' : 'Backfilled'}
                </Text>
              </View>
            </View>

            <View style={styles.rateGrid}>
              <RateCard
                title="Gold 24K"
                value={latest.gold24_inr_per_10g}
                previousValue={previous?.gold24_inr_per_10g}
                unit="per 10g"
              />
              <RateCard
                title="Gold 22K"
                value={latest.gold22_inr_per_10g}
                previousValue={previous?.gold22_inr_per_10g}
                unit="per 10g"
              />
              <RateCard
                title="Gold 18K"
                value={latest.gold18_inr_per_10g}
                previousValue={previous?.gold18_inr_per_10g}
                unit="per 10g"
              />
              <RateCard
                title="Silver 999"
                value={latest.silver999_inr_per_kg}
                previousValue={previous?.silver999_inr_per_kg}
                unit="per kg"
              />
            </View>

            <Text style={styles.sectionTitle}>Last 7 days</Text>
            <View style={styles.historyCard}>
              <View style={styles.historyHeader}>
                <Text style={[styles.historyHeading, styles.dateColumn]}>Date</Text>
                <Text style={styles.historyHeading}>24K / 10g</Text>
                <Text style={styles.historyHeading}>Silver / kg</Text>
              </View>
              {lastSeven.map((row: DailyRateRow) => (
                <View key={row.date} style={styles.historyRow}>
                  <Text style={[styles.historyValue, styles.dateColumn]}>{formatDate(row.date)}</Text>
                  <Text style={styles.historyValue}>{formatINR(row.gold24_inr_per_10g)}</Text>
                  <Text style={styles.historyValue}>{formatINR(row.silver999_inr_per_kg)}</Text>
                </View>
              ))}
            </View>
          </>
        ) : null}

        <Text style={styles.footer}>
          Rates exclude GST and making charges. Source: Bhavflow (bhavflow.com), CC BY 4.0.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8F5EF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E7E0D5',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF7E6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  backText: { color: '#6A1737', fontSize: 32, lineHeight: 35, marginTop: -4 },
  headerCopy: { flex: 1 },
  headerTitle: { color: '#35101F', fontSize: 20, fontWeight: '800' },
  headerDate: { color: '#6A1737', fontSize: 14, fontWeight: '700', marginTop: 2 },
  updatedText: { color: '#737373', fontSize: 11, marginTop: 3 },
  scrollContent: { flexGrow: 1, padding: 16, paddingBottom: 32 },
  outdatedBanner: { padding: 10, borderRadius: 10, backgroundColor: '#FEF3C7', marginBottom: 12 },
  outdatedText: { color: '#92400E', fontWeight: '700', fontSize: 12 },
  offlineBanner: { padding: 10, borderRadius: 10, backgroundColor: '#E0F2FE', marginBottom: 12 },
  offlineText: { color: '#075985', fontWeight: '700', fontSize: 12 },
  latestRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  sectionTitle: { color: '#35101F', fontSize: 16, fontWeight: '800', marginBottom: 10 },
  basisBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  recordedBadge: { backgroundColor: '#DCFCE7' },
  backfilledBadge: { backgroundColor: '#EDE9FE' },
  basisText: { fontSize: 10, fontWeight: '800' },
  recordedText: { color: '#166534' },
  backfilledText: { color: '#5B21B6' },
  rateGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
  rateCard: {
    width: '48.5%',
    minHeight: 132,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 13,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#EEE7DB',
  },
  rateTitle: { color: '#6B7280', fontSize: 12, fontWeight: '700' },
  rateAmount: { color: '#35101F', fontSize: 19, fontWeight: '800', marginTop: 8 },
  rateUnit: { color: '#9CA3AF', fontSize: 10, marginTop: 2 },
  changeText: { fontSize: 11, fontWeight: '700', marginTop: 10 },
  changeUp: { color: '#15803D' },
  changeDown: { color: '#B91C1C' },
  changeSame: { color: '#64748B' },
  noChange: { color: '#64748B', fontSize: 10, marginTop: 10 },
  historyCard: { backgroundColor: '#FFFFFF', borderRadius: 16, paddingHorizontal: 10, borderWidth: 1, borderColor: '#EEE7DB' },
  historyHeader: { flexDirection: 'row', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#EEE7DB' },
  historyHeading: { flex: 1, color: '#6B7280', fontSize: 10, fontWeight: '800', textAlign: 'right' },
  dateColumn: { flex: 1.1, textAlign: 'left' },
  historyRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#EEE7DB' },
  historyValue: { flex: 1, color: '#374151', fontSize: 10, fontWeight: '600', textAlign: 'right' },
  footer: { color: '#737373', fontSize: 11, lineHeight: 17, marginTop: 18, textAlign: 'center' },
  errorCard: { alignItems: 'center', padding: 24, borderRadius: 16, backgroundColor: '#FFFFFF' },
  errorTitle: { color: '#35101F', fontSize: 17, fontWeight: '800' },
  errorMessage: { color: '#6B7280', fontSize: 13, textAlign: 'center', marginTop: 8 },
  retryButton: { backgroundColor: '#6A1737', borderRadius: 20, paddingHorizontal: 24, paddingVertical: 10, marginTop: 16 },
  retryText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  skeletonCard: { width: '48.5%', height: 132, borderRadius: 16, padding: 13, marginBottom: 10, backgroundColor: '#FFFFFF' },
  skeletonShort: { width: '40%', height: 10, backgroundColor: '#EEE7DB', borderRadius: 5, marginBottom: 12 },
  skeletonLong: { width: '76%', height: 20, backgroundColor: '#EEE7DB', borderRadius: 6, marginBottom: 8 },
  skeletonMedium: { width: '56%', height: 12, backgroundColor: '#EEE7DB', borderRadius: 5, marginTop: 8 },
});

export default RatesScreen;
