/**
 * DigitGold - Festival Feature: Festive Glowing Diyas Hero
 */

import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path, Defs, LinearGradient, Stop, G, Ellipse } from 'react-native-svg';

export const FestivalHeroBanner: React.FC = () => {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', height: 130 }}>
      <Svg width={240} height={130} viewBox="0 0 240 130">
        <Defs>
          <LinearGradient id="flameCenter" x1="0" y1="1" x2="0" y2="0">
            <Stop offset="0%" stopColor="#EA580C" />
            <Stop offset="50%" stopColor="#FBBF24" />
            <Stop offset="100%" stopColor="#FEF08A" />
          </LinearGradient>
          <LinearGradient id="diyaPot" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#B45309" />
            <Stop offset="100%" stopColor="#451A03" />
          </LinearGradient>
        </Defs>

        {/* Ambient Sparkles */}
        <Circle cx={30} cy={30} r={2} fill="#FDE047" opacity={0.8} />
        <Circle cx={60} cy={18} r={1.5} fill="#FEF08A" opacity={0.6} />
        <Circle cx={190} cy={22} r={2.5} fill="#FDE047" opacity={0.85} />
        <Circle cx={215} cy={45} r={1.5} fill="#F59E0B" opacity={0.7} />

        {/* Left Small Diya */}
        <G transform="translate(40, 50)">
          {/* Flame */}
          <Path d="M15 15 C13 7 15 2 15 0 C15 2 17 7 15 15 Z" fill="url(#flameCenter)" />
          {/* Base */}
          <Path d="M2 15 C2 24 28 24 28 15 Z" fill="url(#diyaPot)" />
        </G>

        {/* Center Large Diya */}
        <G transform="translate(95, 30)">
          {/* Flame Glow Ring */}
          <Circle cx={25} cy={20} r={16} fill="#F59E0B" opacity={0.2} />
          {/* Center Flame */}
          <Path d="M25 24 C20 12 25 3 25 0 C25 3 30 12 25 24 Z" fill="url(#flameCenter)" />
          {/* Inner Core */}
          <Ellipse cx={25} cy={22} rx={3} ry={5} fill="#FFFFFF" opacity={0.8} />
          {/* Large Diya Clay Pot */}
          <Path d="M0 24 C0 42 50 42 50 24 Z" fill="url(#diyaPot)" />
          {/* Golden Rim */}
          <Ellipse cx={25} cy={24} rx={25} ry={3} fill="#D97706" />
        </G>

        {/* Right Small Diya */}
        <G transform="translate(170, 50)">
          {/* Flame */}
          <Path d="M15 15 C13 7 15 2 15 0 C15 2 17 7 15 15 Z" fill="url(#flameCenter)" />
          {/* Base */}
          <Path d="M2 15 C2 24 28 24 28 15 Z" fill="url(#diyaPot)" />
        </G>
      </Svg>
    </View>
  );
};
