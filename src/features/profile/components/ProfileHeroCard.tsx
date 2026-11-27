/**
 * DigitGold - Profile Hero Card Component
 * Pixel-accurate luxury avatar, monogram 'MR', camera button badge, user name & Gold Club Member badge
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Icon } from '../../../components/Icon';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';
import { color } from '../../../designs/palettes';

export interface ProfileHeroCardProps {
  name: string;
  phone?: string;
  email?: string;
  initials: string;
  membershipTier: string;
  avatarUri?: string | null;
  onCameraPress?: () => void;
}

export const ProfileHeroCard: React.FC<ProfileHeroCardProps> = ({
  name,
  phone,
  email,
  initials,
  membershipTier,
  avatarUri,
  onCameraPress,
}) => {
  return (
    <View style={styles.cardContainer}>
      {/* Centered Avatar with Concentric Gold Rings */}
      <View style={styles.avatarOuterWrapper}>
        <View style={styles.avatarRingOuter}>
          <View style={styles.avatarRingInner}>
            {avatarUri ? (
              <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatarBase}>
                <Text style={styles.initialsText}>{initials || 'MR'}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Camera Badge at Bottom Right */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onCameraPress}
          style={styles.cameraBadge}
          accessibilityRole="button"
          accessibilityLabel="Change profile photo"
        >
          <Icon name="camera" size={moderateScale(13)} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* User Name with Active Status Dot */}
      <View style={styles.nameRow}>
        <Text style={styles.userName}>{name || 'Muthu Ramanathan'}</Text>
        <View style={styles.activeDot} />
      </View>

      {/* Gold Club Member Tier Pill */}
      <View style={styles.tierPill}>
        <Text style={styles.tierStar}>★</Text>
        <Text style={styles.tierText}>{membershipTier || 'Gold Club Member'}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: moderateScale(24),
    paddingVertical: moderateScale(20),
    paddingHorizontal: moderateScale(16),
    alignItems: 'center',
    marginBottom: moderateScale(12),
  },
  avatarOuterWrapper: {
    position: 'relative',
    marginBottom: moderateScale(12),
  },
  avatarRingOuter: {
    width: moderateScale(96),
    height: moderateScale(96),
    borderRadius: moderateScale(48),
    padding: moderateScale(3),
    backgroundColor: '#FAF5EB',
    borderWidth: 2,
    borderColor: '#D4AF37', // Luxury Champagne Gold
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarRingInner: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(44),
    overflow: 'hidden',
    backgroundColor: '#35101F', // Imperial Burgundy Base
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarBase: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#35101F',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  initialsText: {
    fontSize: responsiveFontSize(26),
    fontWeight: '800',
    color: '#E5B842', // Rich Gold Initials
    letterSpacing: 1.5,
  },
  cameraBadge: {
    position: 'absolute',
    bottom: moderateScale(2),
    right: moderateScale(2),
    width: moderateScale(28),
    height: moderateScale(28),
    borderRadius: moderateScale(14),
    backgroundColor: '#2A0818',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(6),
    marginBottom: moderateScale(6),
  },
  userName: {
    fontSize: responsiveFontSize(20),
    fontWeight: '800',
    color: '#35101F',
    letterSpacing: -0.3,
  },
  contactText: {
    color: '#64748B',
    fontSize: responsiveFontSize(12),
    fontWeight: '500',
    textAlign: 'center',
    marginTop: moderateScale(3),
  },
  activeDot: {
    width: moderateScale(10),
    height: moderateScale(10),
    borderRadius: moderateScale(5),
    backgroundColor: '#A7F3D0', // Mint active dot matching screenshot
    borderWidth: 1,
    borderColor: '#6EE7B7',
  },
  tierPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(4),
    borderRadius: moderateScale(20),
    backgroundColor: '#FFFBF2',
    borderWidth: 1,
    borderColor: '#E6D3A3',
  },
  tierStar: {
    fontSize: responsiveFontSize(11),
    color: '#D4AF37',
  },
  tierText: {
    fontSize: responsiveFontSize(12),
    fontWeight: '700',
    color: '#9A6A12',
    letterSpacing: 0.2,
  },
});
