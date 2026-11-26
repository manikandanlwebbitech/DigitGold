/**
 * DigitGold - Authentication & Onboarding Navigator
 * Isolates Onboarding, Welcome, Login, and OTP Verification screen transitions
 */

import React from 'react';
import { OnboardingScreen } from '../features/onbonding';
import { WelcomeScreen, LoginScreen, OtpVerificationScreen } from '../features/auth';
import type { ScreenName } from './types';

export interface AuthNavigatorProps {
  currentScreen: ScreenName;
  authMobile: string;
  setAuthMobile: (mobile: string) => void;
  navigateTo: (screen: ScreenName) => void;
  setScreenStack: React.Dispatch<React.SetStateAction<ScreenName[]>>;
  setCurrentScreen: (screen: ScreenName) => void;
  onLoginSuccess: () => void;
  goBack: () => void;
}

export const AuthNavigator: React.FC<AuthNavigatorProps> = ({
  currentScreen,
  authMobile,
  setAuthMobile,
  navigateTo,
  setScreenStack,
  setCurrentScreen,
  onLoginSuccess,
  goBack,
}) => {
  return (
    <>
      {/* Onboarding Screen */}
      {(currentScreen === 'Onboarding' || currentScreen === 'Onbonding') && (
        <OnboardingScreen
          onGetStarted={() => {
            setScreenStack(['Login']);
            setCurrentScreen('Login');
          }}
          onSkip={() => {
            setScreenStack(['Login']);
            setCurrentScreen('Login');
          }}
          onLogin={() => {
            setScreenStack(['Login']);
            setCurrentScreen('Login');
          }}
          onSignUp={() => {
            setScreenStack(['Login']);
            setCurrentScreen('Login');
          }}
        />
      )}

      {/* Welcome / Auth Landing Screen */}
      {currentScreen === 'Welcome' && (
        <WelcomeScreen
          onLogin={() => {
            setScreenStack(['Login']);
            setCurrentScreen('Login');
          }}
          onSignUp={() => {
            setScreenStack(['Login']);
            setCurrentScreen('Login');
          }}
          onBack={() => {
            setScreenStack(['Onboarding']);
            setCurrentScreen('Onboarding');
          }}
        />
      )}

      {/* Auth: Single Login Screen ("Buy your gold") */}
      {currentScreen === 'Login' && (
        <LoginScreen
          onSendOtp={(phone) => {
            setAuthMobile(phone);
            navigateTo('OtpVerification');
          }}
          onNavigateToOnboarding={() => {
            setScreenStack(['Welcome']);
            setCurrentScreen('Welcome');
          }}
          onDirectLoginSuccess={onLoginSuccess}
        />
      )}

      {/* Auth: OTP Verification Screen */}
      {currentScreen === 'OtpVerification' && (
        <OtpVerificationScreen
          mobileNumber={authMobile}
          onBack={goBack}
          onVerifySuccess={onLoginSuccess}
        />
      )}
    </>
  );
};

export default AuthNavigator;
