/**
 * DigitGold - Global Assets Export Barrel
 * Centralized export for background images and image collections
 */

import { ImageSourcePropType } from 'react-native';

export * from './images';

export const backgorundIMG: ImageSourcePropType = require('./bg/backgorundIMG.png');
export const backgroundImage: ImageSourcePropType = backgorundIMG;
export const appBackground: ImageSourcePropType = backgorundIMG;
