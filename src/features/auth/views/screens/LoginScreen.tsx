/**
 * DigitGold - Login Screen (Auth - MVVM View Layer)
 * Pixel-accurate, fully responsive implementation matching media_1795436202520_50384bb0.png
 * - Floating rounded card container with subtle shadow & clean borders
 * - 3D Isometric Gold Bullion Bar with interactive gold bars drop animation
 * - Hovering golden 3-petal lotus blossom emblem
 * - Responsive smooth keyboard avoidance (form translates up when keyboard appears)
 * - Tap outside to dismiss keyboard
 * - DigitGold brand emblem, Welcome Back, phone input, and Send OTP pill button
 * - Terms & Privacy Policy legal footnote
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  Animated,
  Alert,
  Image,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../../assets';
import { useTheme } from '../../../../theme/ThemeContext';
import {
  AuthLogo,
  AuthInput,
  AuthButton,
  GoldBarDropIllustration,
} from '../components';
import { authStyles } from '../../styles/auth.styles';
import { device, verticalScale, moderateScale, responsiveFontSize } from '../../../../utils/responsive';
import { useLoginViewModel } from '../../viewmodels/useLoginViewModel';
import type { LoginScreenProps } from '../../../../types/features/auth';

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onSendOtp,
  onNavigateToOnboarding,
  onNavigateToRegister,
  onDirectLoginSuccess,
  onOpenTerms,
  onOpenPrivacy,
}) => {
  const { theme, isDark } = useTheme();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const cardTranslateY = useRef(new Animated.Value(0)).current;
  const insets = useSafeAreaInsets();

  const {
    mobileNumber,
    loading,
    errorMessage,
    handleMobileChange,
    handleSendOtp,
  } = useLoginViewModel({
    onSendOtp,
    onDirectLoginSuccess,
  });

  // Responsive keyboard slide-up animation
  useEffect(() => {
    const isTest = (globalThis as any).process?.env?.NODE_ENV === 'test';
    if (isTest) return;

    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const onKeyboardShow = (e: any) => {
      const keyboardHeight = e?.endCoordinates?.height || 260;
      // Calculate responsive upward lift offset
      const liftOffset = -Math.min(keyboardHeight * 0.42, 130);
      Animated.spring(cardTranslateY, {
        toValue: liftOffset,
        friction: 8,
        tension: 55,
        useNativeDriver: true,
      }).start();
    };

    const onKeyboardHide = () => {
      Animated.spring(cardTranslateY, {
        toValue: 0,
        friction: 8,
        tension: 55,
        useNativeDriver: true,
      }).start();
    };

    const showSub = Keyboard.addListener(showEvent, onKeyboardShow);
    const hideSub = Keyboard.addListener(hideEvent, onKeyboardHide);

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const handleTermsPress = () => {
    if (onOpenTerms) {
      onOpenTerms();
    } else {
      Alert.alert(
        'Terms of Service',
        'DigitGold terms ensure safe 24K pure digital gold custody, physical delivery, and KYC compliance under SEBI/RBI regulations.'
      );
    }
  };

  const handleInputFocus = () => {
    setIsInputFocused(true);
  };

  const handleInputBlur = () => {
    setIsInputFocused(false);
  };

  return (
    <View style={authStyles.rootContainer}>
      <Image
        source={backgroundImage}
        style={authStyles.bgImage}
        resizeMode="cover"
        pointerEvents="none"
      />
      <SafeAreaView
        style={[
          authStyles.safeArea,
          { backgroundColor: 'transparent' },
        ]}
        edges={['top', 'left', 'right', 'bottom']}
      >
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? (insets.top > 0 ? insets.top : 20) : 0}
        >
          <ScrollView
            style={{ flex: 1 }}
            keyboardShouldPersistTaps="handled"
            nestedScrollEnabled={true}
            scrollEventThrottle={16}
            canCancelContentTouches={true}
            contentContainerStyle={[
              authStyles.scrollContent,
              {
                flexGrow: 1,
                paddingBottom: insets.bottom > 0 ? insets.bottom + 20 : verticalScale(28),
              },
            ]}
            showsVerticalScrollIndicator={false}
            bounces={true}
            overScrollMode="always"
          >
            {/* Top Brand Header with Logo & DigitGold Title */}
            <View style={authStyles.topSection}>
              <AuthLogo
                emblemSize={device.isSmallDevice ? 32 : 40}
                showTitle={true}
                textColor={isDark ? theme.colors.text.primary : undefined}
              />
            </View>

            {/* Main Center Area with Animated Gold Bars & Form */}
            <View style={authStyles.innerContainer}>
              <Animated.View
                style={[
                  authStyles.cardContainer,
                  {
                    transform: [{ translateY: cardTranslateY }],
                  },
                ]}
              >
                {/* Photorealistic 24K Gold Bars Cascade Drop */}
                <View style={authStyles.cardIllustrationWrapper}>
                  <GoldBarDropIllustration
                    size={moderateScale(device.isSmallDevice ? 120 : 138)}
                    isFocused={isInputFocused}
                  />
                </View>

                {/* Welcome / Buy your gold Header */}
                <View style={authStyles.headingSection}>
                  <Text
                    style={[
                      authStyles.welcomeTitle,
                      { color: isDark ? theme.colors.text.primary : '#1B0924' },
                    ]}
                  >
                    Buy your gold
                  </Text>
                  <Text
                    style={[
                      authStyles.welcomeSubtitle,
                      { color: isDark ? theme.colors.text.muted : undefined },
                    ]}
                  >
                    Login with your mobile number
                  </Text>
                </View>

                {/* Mobile Input & Action Form */}
                <View style={authStyles.formSection}>
                  <AuthInput
                    value={mobileNumber}
                    onChangeText={handleMobileChange}
                    placeholder="Enter Mobile Number"
                    keyboardType="phone-pad"
                    maxLength={10}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                  />

                  {errorMessage.length > 0 && (
                    <Text style={authStyles.errorText}>{errorMessage}</Text>
                  )}

                  <AuthButton
                    title="Send OTP"
                    onPress={handleSendOtp}
                    loading={loading}
                    disabled={mobileNumber.length === 0}
                  />
                </View>
              </Animated.View>
            </View>

            {/* Bottom Legal Terms & Privacy Section */}
            <View style={authStyles.legalSection}>
              <Text
                style={[
                  authStyles.legalPrefixText,
                  { color: isDark ? theme.colors.text.muted : '#8E8A9C' },
                ]}
              >
                By continuing, you agree to our
              </Text>
              <TouchableOpacity activeOpacity={0.8} onPress={handleTermsPress}>
                <Text
                  style={[
                    authStyles.legalLinkText,
                    { color: isDark ? theme.colors.gold[400] : undefined },
                  ]}
                >
                  Terms & Privacy Policy
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  </View>
);
};
