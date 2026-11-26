/**
 * DigitGold - Onboarding Feature Types
 */

import type { ImageSourcePropType } from 'react-native';
import type { IconName } from '../components';

export interface OnboardingSlideData {
  id: string;
  image: ImageSourcePropType;
  titleTop: string;
  titleBottom: string;
  descriptionTop: string;
  descriptionBottom: string;
  dividerIcon?: IconName;
  // Backwards compatibility fields
  badge?: string;
  title?: string;
  description?: string;
  icon?: IconName;
  metricLabel?: string;
  metricValue?: string;
}

export interface OnboardingScreenProps {
  onGetStarted?: () => void;
  onSkip?: () => void;
  onLogin?: () => void;
  onSignUp?: () => void;
}
