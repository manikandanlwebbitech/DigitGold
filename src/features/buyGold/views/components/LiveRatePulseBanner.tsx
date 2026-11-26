import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { moderateScale, responsiveFontSize } from '../../../../utils/responsive';

export interface LiveRatePulseBannerProps {
  rate: number;
  timerFormatted?: string;
  isLoading?: boolean;
  offline?: boolean;
  rateDate?: string;
  onPress?: () => void;
}

export const LiveRatePulseBanner: React.FC<LiveRatePulseBannerProps> = ({
  rate,
  isLoading = false,
  offline = false,
  rateDate,
  onPress,
}) => {
  const formattedRate = rate > 0
    ? String.fromCharCode(8377) + rate.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' / g'
    : isLoading ? 'Fetching rate...' : 'Rate unavailable';

  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={styles.pillContainer}>
      <View style={styles.contentRow}>
        <View style={styles.dotWrapper}>
          <View style={styles.liveDot} />
        </View>
        <View style={styles.textBlock}>
          <View style={styles.textRow}>
            <Text style={styles.ratePrefix}>24K Gold Rate: </Text>
            <Text style={styles.rateHighlight}>{formattedRate}</Text>
          </View>
          <Text style={styles.note}>
            {offline ? 'Offline - saved rate' : rateDate ? 'Updated ' + rateDate : 'Bhavflow daily rate'}
            {'  |  '}
            View all rates
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  pillContainer: {
    backgroundColor: '#FFF8E6',
    borderRadius: moderateScale(24),
    borderWidth: 1,
    borderColor: '#FDE7BE',
    paddingVertical: moderateScale(9),
    paddingHorizontal: moderateScale(14),
    marginBottom: moderateScale(14),
    alignSelf: 'stretch',
    shadowColor: '#CA8A04',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  contentRow: { flexDirection: 'row', alignItems: 'center', gap: moderateScale(8) },
  dotWrapper: {
    width: moderateScale(14),
    height: moderateScale(14),
    borderRadius: moderateScale(7),
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveDot: { width: moderateScale(7), height: moderateScale(7), borderRadius: moderateScale(3.5), backgroundColor: '#10B981' },
  textBlock: { flex: 1 },
  textRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' },
  ratePrefix: { fontSize: responsiveFontSize(12), fontWeight: '500', color: '#713F12' },
  rateHighlight: { fontSize: responsiveFontSize(12.5), fontWeight: '800', color: '#3A0D1E' },
  note: { fontSize: responsiveFontSize(10), fontWeight: '500', color: '#854D0E', marginTop: 3 },
});

export default LiveRatePulseBanner;
