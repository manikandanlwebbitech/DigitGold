/**
 * DigitGold - Buy Gold Feature: Gold Bullion Hero Illustration
 */

import React from 'react';
import { View } from 'react-native';
import Svg, { Polygon, G, Defs, LinearGradient, Stop, Text as SvgText } from 'react-native-svg';
import { buyGoldStyles } from '../styles/buyGold.styles';

export const GoldBullionHero: React.FC = () => {
  return (
    <View style={buyGoldStyles.heroContainer}>
      <Svg width={140} height={90} viewBox="0 0 140 90">
        <Defs>
          <LinearGradient id="bullionTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#FFF4B8" />
            <Stop offset="100%" stopColor="#E5A61E" />
          </LinearGradient>
          <LinearGradient id="bullionFront" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#D9900B" />
            <Stop offset="100%" stopColor="#784502" />
          </LinearGradient>
          <LinearGradient id="bullionSide" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor="#FCD34D" />
            <Stop offset="100%" stopColor="#A16207" />
          </LinearGradient>
        </Defs>

        {/* Base Stack Left */}
        <G transform="translate(15, 30)">
          <Polygon fill="url(#bullionTop)" points="24,0 68,0 56,16 12,16" />
          <Polygon fill="url(#bullionFront)" points="12,16 56,16 56,34 12,34" />
          <Polygon fill="url(#bullionSide)" points="56,16 68,0 68,18 56,34" />
          <SvgText fill="#784502" fontSize="5" fontWeight="bold" x="28" y="26">999.9</SvgText>
        </G>

        {/* Base Stack Right */}
        <G transform="translate(60, 40)">
          <Polygon fill="url(#bullionTop)" points="24,0 68,0 56,16 12,16" />
          <Polygon fill="url(#bullionFront)" points="12,16 56,16 56,34 12,34" />
          <Polygon fill="url(#bullionSide)" points="56,16 68,0 68,18 56,34" />
          <SvgText fill="#784502" fontSize="5" fontWeight="bold" x="28" y="26">24K</SvgText>
        </G>

        {/* Top Centered Bar */}
        <G transform="translate(38, 12)">
          <Polygon fill="url(#bullionTop)" points="24,0 68,0 56,18 12,18" />
          <Polygon fill="url(#bullionFront)" points="12,18 56,18 56,36 12,36" />
          <Polygon fill="url(#bullionSide)" points="56,18 68,0 68,18 56,36" />
          <SvgText fill="#784502" fontSize="6" fontWeight="bold" x="26" y="27">FINE GOLD</SvgText>
        </G>
      </Svg>
    </View>
  );
};
