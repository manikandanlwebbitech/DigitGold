/**
 * DigitGold - Gold SIP Feature: Hero Banner Component
 */

import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Rect, Circle, Ellipse, Path, G, Defs, LinearGradient, Stop } from 'react-native-svg';
import { goldSipStyles } from '../styles/goldSip.styles';

export const SipHeroBanner: React.FC = () => {
  return (
    <View style={goldSipStyles.heroCard}>
      <View style={goldSipStyles.heroLeftContent}>
        <Text style={goldSipStyles.heroTitle}>Start Gold SIP</Text>
        <Text style={goldSipStyles.heroSubtitle}>Save gold regularly, effortlessly</Text>
      </View>

      {/* Isometric 3D Calendar & Gold Coins Graphic */}
      <View style={{ position: 'absolute', right: 8, bottom: 0, width: 120, height: 100 }}>
        <Svg width={120} height={100} viewBox="0 0 130 110">
          <Defs>
            <LinearGradient id="sipGoldTop" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#FDE047" />
              <Stop offset="100%" stopColor="#EAB308" />
            </LinearGradient>
            <LinearGradient id="sipGoldEdge" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#CA8A04" />
              <Stop offset="100%" stopColor="#854D0E" />
            </LinearGradient>
            <LinearGradient id="calGrad" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#FFFFFF" />
              <Stop offset="100%" stopColor="#E2E8F0" />
            </LinearGradient>
          </Defs>

          {/* Isometric Calendar Base */}
          <G transform="translate(48, 12) skewY(-10) scale(0.9)">
            <Rect x={0} y={0} width={56} height={52} rx={7} fill="url(#calGrad)" stroke="#CBD5E1" strokeWidth={1.5} />
            <Rect x={0} y={0} width={56} height={15} rx={7} fill="#F59E0B" />
            <Circle cx={14} cy={25} r={2.5} fill="#E2E8F0" />
            <Circle cx={28} cy={25} r={2.5} fill="#E2E8F0" />
            <Circle cx={42} cy={25} r={2.5} fill="#E2E8F0" />
            <Circle cx={14} cy={35} r={2.5} fill="#E2E8F0" />
            <Circle cx={28} cy={35} r={2.5} fill="#F59E0B" />
            <Circle cx={42} cy={35} r={2.5} fill="#E2E8F0" />
            <Circle cx={14} cy={45} r={2.5} fill="#E2E8F0" />
            <Circle cx={28} cy={45} r={2.5} fill="#E2E8F0" />
          </G>

          {/* Front Gold Stack 1 */}
          <G transform="translate(68, 64)">
            <Ellipse cx={20} cy={22} rx={18} ry={7} fill="url(#sipGoldEdge)" />
            <Path d="M2 17 C2 21 38 21 38 17 V22 C38 26 2 26 2 22 Z" fill="url(#sipGoldEdge)" />
            <Ellipse cx={20} cy={17} rx={18} ry={7} fill="url(#sipGoldTop)" stroke="#FEF08A" strokeWidth={0.8} />
            <Ellipse cx={20} cy={13} rx={18} ry={7} fill="url(#sipGoldEdge)" />
            <Path d="M2 8 C2 12 38 12 38 8 V13 C38 17 2 17 2 13 Z" fill="url(#sipGoldEdge)" />
            <Ellipse cx={20} cy={8} rx={18} ry={7} fill="url(#sipGoldTop)" stroke="#FEF08A" strokeWidth={0.8} />
          </G>

          {/* Front Gold Stack 2 */}
          <G transform="translate(25, 68)">
            <Ellipse cx={18} cy={16} rx={16} ry={6} fill="url(#sipGoldEdge)" />
            <Path d="M2 12 C2 15.5 34 15.5 34 12 V16 C34 19.5 2 19.5 2 16 Z" fill="url(#sipGoldEdge)" />
            <Ellipse cx={18} cy={12} rx={16} ry={6} fill="url(#sipGoldTop)" stroke="#FEF08A" strokeWidth={0.7} />
          </G>
        </Svg>
      </View>
    </View>
  );
};
