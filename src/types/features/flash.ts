/**
 * DigitGold - Flash / Splash Screen Types
 */

export interface FlashScreenProps {
  /**
   * Callback fired after the flash screen has finished its slide-up animation
   * and the main app is completely opened.
   */
  onFinish?: () => void;

  /**
   * Time in milliseconds to show the splash before opening the app.
   * Defaults to 2200ms.
   */
  duration?: number;

  /**
   * Whether to automatically initiate the bottom-to-top open transition.
   * Defaults to true.
   */
  autoOpen?: boolean;
}
