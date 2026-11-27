/**
 * DigitGold - Physical Gold Conversion Banner Component
 * Matches Image 2 UI with "Convert Your Digital Gold to Physical Gold",
 * "Explore Now →" button, and HomeBottomBanner.png 3D gold illustration
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { homeBottomBannerImage } from '../../../../assets';
import { radii, moderateScale, responsiveFontSize } from '../../../../theme';

export interface PhysicalGoldBannerProps {
  onPress?: () => void;
}

export const PhysicalGoldBanner: React.FC<PhysicalGoldBannerProps> = ({ onPress }) => {
  return (
    <View style={styles.cardContainer}>
      {/* Full background image covering the entire banner */}
      <Image
        source={homeBottomBannerImage}
        style={styles.bgImage}
        resizeMode="cover"
      />

      {/* Left content */}
      <View style={styles.textColumn}>
        <Text style={styles.heading}>
          Convert Your Digital Gold to Physical Gold
        </Text>

        <Text style={styles.subtitle}>
          Get gold coins, bars or jewellery delivered safely to your home.
        </Text>

        <TouchableOpacity
          style={styles.exploreButton}
          onPress={onPress}
          activeOpacity={0.85}
          accessibilityLabel="Explore Physical Gold"
        >
          <Text style={styles.exploreText}>Explore Now →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: '100%',
    height: moderateScale(130),
    backgroundColor: '#FFF8EA',
    borderRadius: radii.xl,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(230, 215, 175, 0.7)',
    marginBottom: moderateScale(20),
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

  textColumn: {
    width: '54%',
    paddingLeft: moderateScale(14),
    paddingRight: moderateScale(4),
    zIndex: 2,
    justifyContent: 'center',
  },

  heading: {
    fontSize: responsiveFontSize(13.5),
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: responsiveFontSize(17.5),
  },

  subtitle: {
    fontSize: responsiveFontSize(10.5),
    fontWeight: '500',
    color: '#64748B',
    marginTop: moderateScale(3),
    lineHeight: responsiveFontSize(14),
  },

  exploreButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: moderateScale(5),
    paddingHorizontal: moderateScale(12),
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignSelf: 'flex-start',
    marginTop: moderateScale(8),
  },

  exploreText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: '#0F172A',
  },
});
