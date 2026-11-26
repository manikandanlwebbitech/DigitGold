/**
 * DigitGold - Flash / Splash Screen Component
 * Features clean bottom-to-top motion animation revealing the main app
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  Animated,
  Easing,
  StatusBar,
  TouchableWithoutFeedback,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppImages } from '../../../assets';
import { flashStyles, FLASH_BG_COLOR } from '../styles/flash.styles';
import type { FlashScreenProps } from '../../../types/features/flash';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export const FlashScreen: React.FC<FlashScreenProps> = ({
  onFinish,
  duration = 2200,
  autoOpen = true,
}) => {
  const insets = useSafeAreaInsets();
  const isClosingRef = useRef(false);

  // Entrance animations (glides up smoothly from bottom to center)
  const entranceY = useRef(new Animated.Value(SCREEN_HEIGHT * 0.2)).current;
  const entranceOpacity = useRef(new Animated.Value(0)).current;
  const entranceScale = useRef(new Animated.Value(0.95)).current;

  // Exit transition (slides cleanly up from bottom to top off-screen to open the app)
  const exitSlideUpY = useRef(new Animated.Value(0)).current;
  const exitOpacity = useRef(new Animated.Value(1)).current;

  const handleOpenApp = () => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    // Clean, high-performance slide up from bottom to top
    Animated.parallel([
      Animated.timing(exitSlideUpY, {
        toValue: -SCREEN_HEIGHT,
        duration: 750,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        useNativeDriver: true,
      }),
      Animated.timing(exitOpacity, {
        toValue: 0.95,
        duration: 750,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onFinish?.();
    });
  };

  useEffect(() => {
    // 1. Entrance animation: moves up from bottom to center with fade & subtle scale
    Animated.parallel([
      Animated.timing(entranceY, {
        toValue: 0,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(entranceOpacity, {
        toValue: 1,
        duration: 600,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
      Animated.timing(entranceScale, {
        toValue: 1,
        duration: 750,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    // Auto-open after duration: smoothly slides up to reveal main app
    let timer: ReturnType<typeof setTimeout> | null = null;
    if (autoOpen) {
      timer = setTimeout(() => {
        handleOpenApp();
      }, duration);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [autoOpen, duration]);

  return (
    <Animated.View
      style={[
        flashStyles.rootOverlay,
        {
          opacity: exitOpacity,
          transform: [{ translateY: exitSlideUpY }],
        },
      ]}
    >
      <StatusBar barStyle="light-content" />

      <TouchableWithoutFeedback onPress={handleOpenApp}>
        <View style={flashStyles.container}>
          {/* Animated Image Content: smooth bottom-to-center rise */}
          <Animated.View
            style={[
              flashStyles.contentWrapper,
              {
                opacity: entranceOpacity,
                transform: [
                  { translateY: entranceY },
                  { scale: entranceScale },
                ],
              },
            ]}
          >
            <Image
              source={AppImages.Flash}
              style={flashStyles.image}
              resizeMode="cover"
            />
          </Animated.View>

          {/* Bottom brand info */}
          <View
            style={[
              flashStyles.bottomContainer,
              { bottom: insets.bottom > 0 ? insets.bottom + 20 : 36 },
            ]}
          >
            <View style={flashStyles.taglineContainer}>
              <Text style={flashStyles.taglineText}>DigitGold • 24K Digital Gold</Text>
              <Text style={flashStyles.skipHint}>Tap anywhere to skip</Text>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Animated.View>
  );
};
