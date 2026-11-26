/**
 * DigitGold - Photorealistic 24K Gold Bullion Bars Drop Animation
 * - Original, photorealistic 24K gold bullion bars (no cartoon outlines)
 * - Multi-stop brushed metallic reflections, mirror bevels, and debossed mint hallmarks
 * - Tight, compact vertical layout with zero unnecessary spacing
 * - Smooth physical gravity cascade drop with spring settling
 * - Interactive: Re-triggers when mobile input is focused
 */

import React, { useEffect, useRef } from 'react';
import { View, Animated, Easing, StyleSheet } from 'react-native';
import Svg, {
  Path,
  Rect,
  Defs,
  LinearGradient,
  RadialGradient,
  Stop,
  G,
  Text as SvgText,
} from 'react-native-svg';
import { moderateScale } from '../../../../utils/responsive';

export interface GoldBarDropIllustrationProps {
  size?: number;
  isFocused?: boolean;
}

// Single Photorealistic 24K Minted Gold Bullion Ingot
const RealisticBullionBar: React.FC<{
  width: number;
  height: number;
  hallmarkWeight?: string;
  idPrefix: string;
}> = ({ width, height, hallmarkWeight = '100g', idPrefix }) => {
  return (
    <View style={{ width, height, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={width} height={height} viewBox="0 0 74 36" fill="none">
        <Defs>
          {/* Surface Specular Reflection (Diagonal Studio Softbox) */}
          <LinearGradient id={`${idPrefix}_surfaceGrad`} x1="10%" y1="0%" x2="90%" y2="100%">
            <Stop offset="0%" stopColor="#DF9F27" />
            <Stop offset="18%" stopColor="#FEE684" />
            <Stop offset="28%" stopColor="#FFFDF2" />
            <Stop offset="42%" stopColor="#F5C656" />
            <Stop offset="68%" stopColor="#BA7B15" />
            <Stop offset="88%" stopColor="#E9B749" />
            <Stop offset="100%" stopColor="#965D0A" />
          </LinearGradient>

          {/* Front Bevel Thickness Shadow */}
          <LinearGradient id={`${idPrefix}_frontBevel`} x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#B37817" />
            <Stop offset="40%" stopColor="#8C580C" />
            <Stop offset="100%" stopColor="#5E3803" />
          </LinearGradient>

          {/* Left Angle Shadow */}
          <LinearGradient id={`${idPrefix}_leftBevel`} x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#A86E12" />
            <Stop offset="100%" stopColor="#502E02" />
          </LinearGradient>

          {/* Soft Physical Drop Shadow */}
          <RadialGradient id={`${idPrefix}_castShadow`} cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="0%" stopColor="#2E1202" stopOpacity="0.25" />
            <Stop offset="65%" stopColor="#2E1202" stopOpacity="0.12" />
            <Stop offset="100%" stopColor="#2E1202" stopOpacity="0" />
          </RadialGradient>
        </Defs>

        {/* Soft Cast Ground Contact Shadow */}
        <Rect x="2" y="30" width="70" height="6" rx="3" fill={`url(#${idPrefix}_castShadow)`} />

        {/* Front Bevel Thickness (3D Edge) */}
        <Path
          d="M3 26 L71 26 L69 33 L5 33 Z"
          fill={`url(#${idPrefix}_frontBevel)`}
        />

        {/* Left Edge Bevel */}
        <Path
          d="M3 26 L10 5 L12 6 L5 33 Z"
          fill={`url(#${idPrefix}_leftBevel)`}
        />

        {/* Main Polished Bullion Top Face */}
        <Path
          d="M10 5 L64 5 L71 26 L3 26 Z"
          fill={`url(#${idPrefix}_surfaceGrad)`}
        />

        {/* Top-Left Razor Sharp Specular Light Edge Rim */}
        <Path
          d="M10 5 L64 5"
          stroke="#FFFFFF"
          strokeWidth="0.9"
          strokeOpacity="0.92"
        />
        <Path
          d="M10 5 L3 26"
          stroke="#FFFBEB"
          strokeWidth="0.8"
          strokeOpacity="0.75"
        />

        {/* Bottom Shadow Edge Rim */}
        <Path
          d="M3 26 L71 26"
          stroke="#784705"
          strokeWidth="0.6"
        />

        {/* Inset Mint Border (Debossed Inner Frame) */}
        <Path
          d="M13 8 L61 8 L67 23 L7 23 Z"
          stroke="#945F0D"
          strokeWidth="0.7"
          strokeOpacity="0.7"
        />
        <Path
          d="M13.5 8.5 L61.5 8.5"
          stroke="#FFF2BC"
          strokeWidth="0.5"
          strokeOpacity="0.6"
        />

        {/* Realistic Mint Stamping (Debossed with shadow & highlight offset) */}
        {/* Shadow layer */}
        <G opacity={0.65}>
          <SvgText
            x="37"
            y="13.2"
            fontSize="4.8"
            fontWeight="bold"
            fill="#5E3804"
            textAnchor="middle"
            letterSpacing="0.6"
          >
            999.9
          </SvgText>
          <SvgText
            x="37"
            y="17.2"
            fontSize="2.8"
            fontWeight="700"
            fill="#5E3804"
            textAnchor="middle"
            letterSpacing="1"
          >
            FINE GOLD
          </SvgText>
          <SvgText
            x="37"
            y="20.8"
            fontSize="2.6"
            fontWeight="600"
            fill="#6E4407"
            textAnchor="middle"
            letterSpacing="0.8"
          >
            {hallmarkWeight} • 24K
          </SvgText>
        </G>

        {/* Highlight deboss relief */}
        <G opacity={0.5}>
          <SvgText
            x="37"
            y="13.6"
            fontSize="4.8"
            fontWeight="bold"
            fill="#FFF5D6"
            textAnchor="middle"
            letterSpacing="0.6"
          >
            999.9
          </SvgText>
        </G>
      </Svg>
    </View>
  );
};

export const GoldBarDropIllustration: React.FC<GoldBarDropIllustrationProps> = ({
  size = 135,
  isFocused = false,
}) => {
  // Animation values for realistic gold bars cascade
  const bar1Drop = useRef(new Animated.Value(-70)).current;
  const bar1Opacity = useRef(new Animated.Value(0)).current;

  const bar2Drop = useRef(new Animated.Value(-85)).current;
  const bar2Opacity = useRef(new Animated.Value(0)).current;

  const bar3Drop = useRef(new Animated.Value(-75)).current;
  const bar3Opacity = useRef(new Animated.Value(0)).current;

  const bar4Drop = useRef(new Animated.Value(-95)).current;
  const bar4Opacity = useRef(new Animated.Value(0)).current;

  const bar5Drop = useRef(new Animated.Value(-110)).current;
  const bar5Opacity = useRef(new Animated.Value(0)).current;

  const glintOpacity = useRef(new Animated.Value(0)).current;

  const isTest = (globalThis as any).process?.env?.NODE_ENV === 'test';

  const triggerCascadeAnimation = () => {
    if (isTest) {
      bar1Drop.setValue(0);
      bar1Opacity.setValue(1);
      bar2Drop.setValue(0);
      bar2Opacity.setValue(1);
      bar3Drop.setValue(0);
      bar3Opacity.setValue(1);
      bar4Drop.setValue(0);
      bar4Opacity.setValue(1);
      bar5Drop.setValue(0);
      bar5Opacity.setValue(1);
      glintOpacity.setValue(1);
      return;
    }

    // Reset positions
    bar1Drop.setValue(-70);
    bar1Opacity.setValue(0);
    bar2Drop.setValue(-85);
    bar2Opacity.setValue(0);
    bar3Drop.setValue(-75);
    bar3Opacity.setValue(0);
    bar4Drop.setValue(-95);
    bar4Opacity.setValue(0);
    bar5Drop.setValue(-110);
    bar5Opacity.setValue(0);
    glintOpacity.setValue(0);

    const makeDrop = (dropVal: Animated.Value, opacityVal: Animated.Value, delay: number, friction = 6) => {
      return Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(opacityVal, {
            toValue: 1,
            duration: 110,
            useNativeDriver: true,
          }),
          Animated.spring(dropVal, {
            toValue: 0,
            friction,
            tension: 75,
            useNativeDriver: true,
          }),
        ]),
      ]);
    };

    // Staggered physical drop of 5 realistic gold bars
    Animated.parallel([
      makeDrop(bar1Drop, bar1Opacity, 0, 5.5),
      makeDrop(bar2Drop, bar2Opacity, 50, 5.5),
      makeDrop(bar3Drop, bar3Opacity, 110, 6),
      makeDrop(bar4Drop, bar4Opacity, 175, 6.2),
      makeDrop(bar5Drop, bar5Opacity, 240, 5.2),
      Animated.sequence([
        Animated.delay(300),
        Animated.timing(glintOpacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  };

  useEffect(() => {
    if (isTest) return;

    const timer = setTimeout(() => {
      triggerCascadeAnimation();
    }, 120);

    return () => clearTimeout(timer);
  }, []);

  // Re-trigger drop cascade when user focuses on the mobile number input
  useEffect(() => {
    if (isFocused && !isTest) {
      triggerCascadeAnimation();
    }
  }, [isFocused]);

  const scale = size / 135;
  const containerHeight = moderateScale(76 * scale);
  const containerWidth = moderateScale(158 * scale);
  const barW = 74 * scale;
  const barH = 36 * scale;

  return (
    <View style={[styles.container, { width: containerWidth, height: containerHeight }]}>
      {/* Tier 1 (Base Tier - 3 Gold Bars) */}

      {/* Bar 1: Bottom Left */}
      <Animated.View
        style={[
          styles.barWrapper,
          {
            left: moderateScale(4 * scale),
            top: moderateScale(34 * scale),
            transform: [
              { translateY: isTest ? 0 : bar1Drop },
              { rotate: '-3deg' },
            ],
            opacity: isTest ? 1 : bar1Opacity,
            zIndex: 2,
          },
        ]}
      >
        <RealisticBullionBar width={barW} height={barH} hallmarkWeight="100g" idPrefix="b1" />
      </Animated.View>

      {/* Bar 2: Bottom Right */}
      <Animated.View
        style={[
          styles.barWrapper,
          {
            right: moderateScale(4 * scale),
            top: moderateScale(34 * scale),
            transform: [
              { translateY: isTest ? 0 : bar2Drop },
              { rotate: '3deg' },
            ],
            opacity: isTest ? 1 : bar2Opacity,
            zIndex: 2,
          },
        ]}
      >
        <RealisticBullionBar width={barW} height={barH} hallmarkWeight="100g" idPrefix="b2" />
      </Animated.View>

      {/* Bar 3: Bottom Center */}
      <Animated.View
        style={[
          styles.barWrapper,
          {
            left: moderateScale(42 * scale),
            top: moderateScale(36 * scale),
            transform: [{ translateY: isTest ? 0 : bar3Drop }],
            opacity: isTest ? 1 : bar3Opacity,
            zIndex: 3,
          },
        ]}
      >
        <RealisticBullionBar width={barW} height={barH} hallmarkWeight="1000g" idPrefix="b3" />
      </Animated.View>

      {/* Tier 2 (Middle Tier - 1 Left-Center Gold Bar) */}
      <Animated.View
        style={[
          styles.barWrapper,
          {
            left: moderateScale(22 * scale),
            top: moderateScale(16 * scale),
            transform: [
              { translateY: isTest ? 0 : bar4Drop },
              { rotate: '1.5deg' },
            ],
            opacity: isTest ? 1 : bar4Opacity,
            zIndex: 4,
          },
        ]}
      >
        <RealisticBullionBar width={barW} height={barH} hallmarkWeight="500g" idPrefix="b4" />
      </Animated.View>

      {/* Tier 3 (Apex / Top Gold Bar) */}
      <Animated.View
        style={[
          styles.barWrapper,
          {
            left: moderateScale(48 * scale),
            top: moderateScale(2 * scale),
            transform: [
              { translateY: isTest ? 0 : bar5Drop },
              { rotate: '-1.5deg' },
            ],
            opacity: isTest ? 1 : bar5Opacity,
            zIndex: 5,
          },
        ]}
      >
        <RealisticBullionBar width={barW} height={barH} hallmarkWeight="250g" idPrefix="b5" />
      </Animated.View>

      {/* Specular Glint Star Highlight on Top Edge */}
      <Animated.View
        style={[
          styles.glintStar,
          {
            opacity: isTest ? 1 : glintOpacity,
            top: moderateScale(4 * scale),
            left: moderateScale(54 * scale),
            zIndex: 6,
          },
        ]}
      >
        <Svg width={14 * scale} height={14 * scale} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 2 L13.5 9.5 L21 12 L13.5 14.5 L12 22 L10.5 14.5 L3 12 L10.5 9.5 Z"
            fill="#FFFFFF"
            opacity="0.9"
          />
        </Svg>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginVertical: 0,
    paddingVertical: 0,
  },
  barWrapper: {
    position: 'absolute',
  },
  glintStar: {
    position: 'absolute',
  },
});
