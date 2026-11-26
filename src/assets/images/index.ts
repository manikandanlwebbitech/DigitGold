/**
 * DigitGold - Centralized Image Asset Export Hub
 * All app images are cleanly exported from this single file
 */

import { ImageSourcePropType } from 'react-native';

export const totalGoldCardImage: ImageSourcePropType = require('./totalGoldCard.png');
export const homeBottomBannerImage: ImageSourcePropType = require('./HomeBottomBanner.png');
export const flashImage: ImageSourcePropType = require('./Flash.png');
export const onboarding1Image: ImageSourcePropType = require('./OnBoand1.png');
export const onboarding2Image: ImageSourcePropType = require('./onboand2.png');
export const onboarding3Image: ImageSourcePropType = require('./onboad3.jpg');

export const AppImages = {
  Flash: flashImage,
  flash: flashImage,
  onboarding1: onboarding1Image,
  onboarding2: onboarding2Image,
  onboarding3: onboarding3Image,
  OnBoand1: onboarding1Image,
  onboand2: onboarding2Image,
  onboad3: onboarding3Image,
  totalGoldCard: totalGoldCardImage,
  TotalGoldCard: totalGoldCardImage,
  homeBottomBanner: homeBottomBannerImage,
  HomeBottomBanner: homeBottomBannerImage,
};

export {
  totalGoldCardImage as totalGoldCard,
  homeBottomBannerImage as homeBottomBanner,
};
