/**
 * DigitGold - Global Avatar Component
 */

import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { layout } from '../designs/spacing';
import { radii } from '../designs/radii';
import { moderateScale, responsiveFontSize } from '../utils/responsive';
import type { AvatarSize, AvatarProps } from '../types/components';

export type { AvatarSize, AvatarProps };

export const avatarStyles = StyleSheet.create({
  // Small Avatar (Member list)
  sm: {
    width: layout.avatarSizeSm,
    height: layout.avatarSizeSm,
    borderRadius: radii.full,
    backgroundColor: colors.gold[100],
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: colors.gold[300],
  },
  // Medium Avatar
  md: {
    width: layout.avatarSizeMd,
    height: layout.avatarSizeMd,
    borderRadius: radii.full,
    backgroundColor: colors.gold[100],
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  // Large Avatar (Profile & Settings)
  lg: {
    width: layout.avatarSizeLg,
    height: layout.avatarSizeLg,
    borderRadius: radii.full,
    backgroundColor: colors.slate[200],
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: colors.common.white,
  },
  // Gold Ring Avatar (Family Hero)
  goldRingContainer: {
    width: layout.avatarSizeXl,
    height: layout.avatarSizeXl,
    borderRadius: radii.full,
    padding: moderateScale(3),
    backgroundColor: colors.gold[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  goldRingInner: {
    width: '100%',
    height: '100%',
    borderRadius: radii.full,
    borderWidth: 2,
    borderColor: colors.common.white,
    backgroundColor: colors.gold[50],
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  initials: {
    fontSize: responsiveFontSize(14),
    fontWeight: '700',
    color: colors.gold[800],
  },
});





export const Avatar: React.FC<AvatarProps> = ({
  source,
  name,
  size = 'md',
  style,
}) => {
  const getInitials = (n?: string) => {
    if (!n) return 'DG';
    const parts = n.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return n.slice(0, 2).toUpperCase();
  };

  if (size === 'goldRing') {
    return (
      <View style={[avatarStyles.goldRingContainer, style]}>
        <View style={avatarStyles.goldRingInner}>
          {source ? (
            <Image source={source} style={avatarStyles.image} />
          ) : (
            <Text style={avatarStyles.initials}>{getInitials(name)}</Text>
          )}
        </View>
      </View>
    );
  }

  const getSizeStyle = () => {
    switch (size) {
      case 'sm':
        return avatarStyles.sm;
      case 'lg':
        return avatarStyles.lg;
      case 'md':
      default:
        return avatarStyles.md;
    }
  };

  return (
    <View style={[getSizeStyle(), style]}>
      {source ? (
        <Image source={source} style={avatarStyles.image} />
      ) : (
        <Text style={avatarStyles.initials}>{getInitials(name)}</Text>
      )}
    </View>
  );
};
