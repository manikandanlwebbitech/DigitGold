/**
 * DigitGold - Auth Feature Types
 */

export interface AuthLogoProps {
  emblemSize?: number;
  showTitle?: boolean;
  textColor?: string;
}

export interface AuthInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: 'phone-pad' | 'numeric' | 'default';
  maxLength?: number;
  autoFocus?: boolean;
  disabled?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
}

export interface AuthButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export interface LoginScreenProps {
  onSendOtp?: (mobileNumber: string) => void;
  onNavigateToOnboarding?: () => void;
  onNavigateToRegister?: () => void;
  onOpenTerms?: () => void;
  onOpenPrivacy?: () => void;
  onDirectLoginSuccess?: () => void;
}

export interface RegisterScreenProps {
  onRegisterSuccess: (userData?: { role?: string; name: string; phone: string; email: string }) => void;
  onNavigateToLogin: () => void;
  onOpenTerms?: () => void;
  onOpenPrivacy?: () => void;
}

export interface OtpVerificationScreenProps {
  mobileNumber?: string;
  onVerifySuccess: () => void;
  onBack: () => void;
  onResendOtp?: () => void;
}

export interface WelcomeScreenProps {
  onLogin?: () => void;
  onSignUp?: () => void;
  onBack?: () => void;
}
