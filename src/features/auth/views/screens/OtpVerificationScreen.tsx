/**
 * DigitGold - OTP Verification Screen (MVVM - View Layer)
 * Secure 4-digit verification code screen with clean responsive layout & spacing
 */

import React from 'react';
import {
  View,
  Text,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { backgroundImage } from '../../../../assets';
import { useTheme } from '../../../../theme/ThemeContext';
import { Icon } from '../../../../components/Icon';
import { AuthLogo, OtpInput, AuthButton } from '../components';
import { authStyles } from '../../styles/auth.styles';
import { device, verticalScale, moderateScale } from '../../../../utils/responsive';
import { useOtpViewModel } from '../../viewmodels/useOtpViewModel';
import type { OtpVerificationScreenProps } from '../../../../types/features/auth';

export const OtpVerificationScreen: React.FC<OtpVerificationScreenProps> = ({
  mobileNumber = '9876543210',
  onVerifySuccess,
  onBack,
  onResendOtp,
}) => {
  const { theme, isDark } = useTheme();
  const insets = useSafeAreaInsets();

  const {
    otp,
    timer,
    isVerifying,
    errorMessage,
    formattedMobile,
    canResend,
    handleOtpChange,
    handleVerify,
    handleResend,
  } = useOtpViewModel({
    mobileNumber,
    onVerifySuccess,
    onBack,
  });

  const onResendClick = () => {
    handleResend();
    onResendOtp?.();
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
          <View style={authStyles.innerContainer}>
            {/* Header with Back Button */}
            <View style={authStyles.headerRow}>
              <TouchableOpacity
                onPress={onBack}
                style={[
                  authStyles.backButton,
                  {
                    backgroundColor: isDark
                      ? theme.colors.navy[900]
                      : authStyles.backButton.backgroundColor,
                  },
                ]}
                activeOpacity={0.8}
              >
                <Icon
                  name="back"
                  size={moderateScale(20)}
                  color={isDark ? theme.colors.text.primary : '#24062B'}
                />
              </TouchableOpacity>
              <AuthLogo
                emblemSize={device.isSmallDevice ? 28 : 34}
                showTitle={false}
              />
              <View style={{ width: moderateScale(40) }} />
            </View>

            {/* Title & Sent Number Notice */}
            <View
              style={[
                authStyles.headingSection,
                { marginTop: verticalScale(device.isSmallDevice ? 10 : 16) },
              ]}
            >
              <Text
                style={[
                  authStyles.welcomeTitle,
                  { color: isDark ? theme.colors.text.primary : '#1B0924' },
                ]}
              >
                Verification Code
              </Text>
              <Text
                style={[
                  authStyles.welcomeSubtitle,
                  {
                    textAlign: 'center',
                    color: isDark ? theme.colors.text.muted : undefined,
                  },
                ]}
              >
                We sent a 4-digit code to{'\n'}
                <Text
                  style={{
                    fontWeight: '700',
                    color: isDark ? theme.colors.gold[400] : '#24062B',
                  }}
                >
                  {formattedMobile}
                </Text>
              </Text>
            </View>

            {/* OTP Input */}
            <View style={authStyles.formSection}>
              <OtpInput
                length={4}
                value={otp}
                onChange={handleOtpChange}
              />

              {errorMessage.length > 0 && (
                <Text
                  style={[
                    authStyles.errorText,
                    { textAlign: 'center', marginBottom: verticalScale(10) },
                  ]}
                >
                  {errorMessage}
                </Text>
              )}

              <AuthButton
                title="Verify & Continue"
                onPress={handleVerify}
                loading={isVerifying}
                disabled={otp.length < 4}
              />

              {/* Resend OTP Timer Section */}
              <View style={authStyles.resendSection}>
                <Text
                  style={[
                    authStyles.resendPrompt,
                    { color: isDark ? theme.colors.text.muted : undefined },
                  ]}
                >
                  Didn't receive code?
                </Text>
                {canResend ? (
                  <TouchableOpacity activeOpacity={0.8} onPress={onResendClick}>
                    <Text
                      style={[
                        authStyles.resendAction,
                        { color: isDark ? theme.colors.gold[400] : '#24062B' },
                      ]}
                    >
                      Resend OTP
                    </Text>
                  </TouchableOpacity>
                ) : (
                  <Text style={authStyles.resendTimer}>
                    0:{timer < 10 ? `0${timer}` : timer}s
                  </Text>
                )}
              </View>
            </View>
          </View>

          {/* Bottom Help */}
          <View style={authStyles.legalSection}>
            <Text
              style={[
                authStyles.legalPrefixText,
                { color: isDark ? theme.colors.text.muted : '#8E8A9C' },
              ]}
            >
              Need assistance logging in?
            </Text>
            <TouchableOpacity activeOpacity={0.8} onPress={onBack}>
              <Text
                style={[
                  authStyles.legalLinkText,
                  { color: isDark ? theme.colors.gold[400] : '#24062B' },
                ]}
              >
                Change Mobile Number
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  </View>
);
};
