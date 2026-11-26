/**
 * DigitGold - Auth Feature Models (MVVM)
 * Data structures, validation contracts, and screen state interfaces
 */

export interface LoginFormData {
  mobileNumber: string;
  isValid: boolean;
  errorMessage?: string;
}

export interface OtpVerificationData {
  mobileNumber: string;
  otp: string;
  isValid: boolean;
  timerSeconds: number;
  canResend: boolean;
}

export interface WelcomeScreenContent {
  titleTop: string;
  titleBottom: string;
  descriptionTop: string;
  descriptionBottom: string;
  loginButtonText: string;
  signUpButtonText: string;
}

export const DEFAULT_WELCOME_CONTENT: WelcomeScreenContent = {
  titleTop: 'Save Gold',
  titleBottom: 'Smarter Way',
  descriptionTop: 'Buy digital gold and save',
  descriptionBottom: 'through our trusted schemes',
  loginButtonText: 'Login',
  signUpButtonText: 'Sign Up',
};
