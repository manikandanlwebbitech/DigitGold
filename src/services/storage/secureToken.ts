/**
 * DigitGold - Secure Token Storage Service
 * Uses react-native-keychain with automatic safe fallback to AsyncStorage
 */

import * as Keychain from 'react-native-keychain';
import { storage } from './storage';

const TOKEN_SERVICE = 'digit_gold_auth_token';
const REFRESH_TOKEN_SERVICE = 'digit_gold_refresh_token';
const FALLBACK_TOKEN_KEY = '@digit_gold_secure_token';
const FALLBACK_REFRESH_KEY = '@digit_gold_secure_refresh_token';

export const secureToken = {
  /**
   * Save user authentication token securely
   */
  async saveToken(token: string): Promise<void> {
    try {
      await Keychain.setGenericPassword('auth_user', token, {
        service: TOKEN_SERVICE,
      });
    } catch {
      // Fallback for environments where Keychain is unavailable (e.g., Jest/Mock)
      await storage.setItem(FALLBACK_TOKEN_KEY, token);
    }
  },

  /**
   * Retrieve the stored authentication token
   */
  async getToken(): Promise<string | null> {
    try {
      const credentials = await Keychain.getGenericPassword({
        service: TOKEN_SERVICE,
      });
      if (credentials && credentials.password) {
        return credentials.password;
      }
    } catch {
      // Fallback lookup
    }
    return await storage.getItem(FALLBACK_TOKEN_KEY);
  },

  /**
   * Remove stored authentication token (on logout)
   */
  async removeToken(): Promise<void> {
    try {
      await Keychain.resetGenericPassword({ service: TOKEN_SERVICE });
    } catch {
      // Fallback cleanup
    }
    await storage.removeItem(FALLBACK_TOKEN_KEY);
  },

  /**
   * Save refresh token securely
   */
  async saveRefreshToken(refreshToken: string): Promise<void> {
    try {
      await Keychain.setGenericPassword('auth_refresh', refreshToken, {
        service: REFRESH_TOKEN_SERVICE,
      });
    } catch {
      await storage.setItem(FALLBACK_REFRESH_KEY, refreshToken);
    }
  },

  /**
   * Retrieve stored refresh token
   */
  async getRefreshToken(): Promise<string | null> {
    try {
      const credentials = await Keychain.getGenericPassword({
        service: REFRESH_TOKEN_SERVICE,
      });
      if (credentials && credentials.password) {
        return credentials.password;
      }
    } catch {
      // Fallback lookup
    }
    return await storage.getItem(FALLBACK_REFRESH_KEY);
  },

  /**
   * Clear all tokens
   */
  async clearAllTokens(): Promise<void> {
    await this.removeToken();
    try {
      await Keychain.resetGenericPassword({ service: REFRESH_TOKEN_SERVICE });
    } catch {
      // Fallback cleanup
    }
    await storage.removeItem(FALLBACK_REFRESH_KEY);
  },
};

export default secureToken;
