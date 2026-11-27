/**
 * DigitGold - Auth Feature Barrel Export (MVVM)
 */

export * from './models';
export * from './store';
export * from './services/authApi';
export * from './viewmodels';
export * from './views';
export * from './screens/LoginScreen';
export * from './screens/RegisterScreen';
export * from './screens/OtpVerificationScreen';
export * from './screens/OTPScreen';
export { WelcomeScreen } from './views/screens/WelcomeScreen';
export type { WelcomeScreenProps } from './views/screens/WelcomeScreen';
export * from './components/AuthLogo';
export * from './components/AuthInput';
export * from './components/AuthButton';
export * from './components/OtpInput';
export { GoldBarDropIllustration } from './views/components/GoldBarDropIllustration';
export * from './styles/auth.styles';
export * from './auth.slice';
export * from './auth.thunk';
export * from './auth.service';
export * from './auth.types';
