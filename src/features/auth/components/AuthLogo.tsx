/**
 * DigitGold - Auth Brand Emblem & Logo Component
 * Pixel-accurate vector representation matching the uploaded reference
 */

import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { authStyles, AUTH_PRIMARY_COLOR } from '../styles/auth.styles';
import type { AuthLogoProps } from '../../../types/features/auth';

export const AuthLogo: React.FC<AuthLogoProps> = ({
  emblemSize = 42,
  showTitle = true,
  textColor = AUTH_PRIMARY_COLOR,
}) => {
  return (
    <View style={authStyles.logoContainer}>
      <Svg
        width={emblemSize}
        height={emblemSize * 0.9}
        viewBox="0 0 48 42"
        fill="none"
      >
        <Defs>
          <LinearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#FDE68A" />
            <Stop offset="50%" stopColor="#EAB308" />
            <Stop offset="100%" stopColor="#CA8A04" />
          </LinearGradient>
        </Defs>

        {/* Central Upright Lotus Petal */}
        <Path
          d="M24 3 C27 8, 29 16, 24 28 C19 16, 21 8, 24 3 Z"
          fill="url(#goldGradient)"
        />

        {/* Left Spreading Petal */}
        <Path
          d="M22 28 C16 27, 8 20, 6 12 C11 11, 18 16, 22 28 Z"
          fill="url(#goldGradient)"
        />

        {/* Right Spreading Petal */}
        <Path
          d="M26 28 C32 27, 40 20, 42 12 C37 11, 30 16, 26 28 Z"
          fill="url(#goldGradient)"
        />

        {/* Base Lotus Bud / Stem Accent */}
        <Path
          d="M21 28.5 C23 30.5, 25 30.5, 27 28.5 C25 29.5, 23 29.5, 21 28.5 Z"
          fill="#B45309"
        />
      </Svg>

      {showTitle && (
        <Text style={[authStyles.appTitle, { color: textColor }]}>
          DigitGold
        </Text>
      )}
    </View>
  );
};
