/**
 * DigitGold - Onboarding Feature Models (MVVM - Model Layer)
 */

import type { ImageSourcePropType } from 'react-native';
import { AppImages } from '../../../assets';

export interface OnboardingSlideItem {
  id: string;
  image: ImageSourcePropType;
  titleTop: string;
  titleBottomPlum: string;
  titleBottomGold: string;
  descriptionTop: string;
  descriptionBottom: string;
}

export const ONBOARDING_SLIDES: OnboardingSlideItem[] = [
  {
    id: '1',
    image: AppImages.onboarding2, // Diamond ring in purple velvet jewelry box
    titleTop: 'Save Gold',
    titleBottomPlum: 'Smarter',
    titleBottomGold: 'Way',
    descriptionTop: 'Buy digital gold and save',
    descriptionBottom: 'through our trusted schemes',
  },
  {
    id: '2',
    image: AppImages.onboarding1, // Emerald green luxury jewelry
    titleTop: 'Invest Pure',
    titleBottomPlum: '24K 99.9%',
    titleBottomGold: 'Gold',
    descriptionTop: 'Insured digital gold stored in',
    descriptionBottom: "institutional Brink's vaults from ₹10",
  },
  {
    id: '3',
    image: AppImages.onboarding3, // Amber gold bullion & coins
    titleTop: 'Doorstep Delivery',
    titleBottomPlum: 'Anytime,',
    titleBottomGold: 'Anywhere',
    descriptionTop: 'Convert to certified physical coins',
    descriptionBottom: 'delivered safely to your doorstep',
  },
];
