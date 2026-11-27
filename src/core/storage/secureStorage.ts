import * as Keychain from 'react-native-keychain';
import { storage } from './storage';

const TOKEN_SERVICE = 'digit_gold_auth_token';
const REFRESH_TOKEN_SERVICE = 'digit_gold_refresh_token';
const FALLBACK_TOKEN_KEY = '@digit_gold_secure_token';
const FALLBACK_REFRESH_KEY = '@digit_gold_secure_refresh_token';

export const secureStorage = {
  async saveToken(token: string): Promise<void> {
    try {
      await Keychain.setGenericPassword('auth_user', token, {
        service: TOKEN_SERVICE,
      });
    } catch {
      await storage.setItem(FALLBACK_TOKEN_KEY, token);
    }
  },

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

  async removeToken(): Promise<void> {
    try {
      await Keychain.resetGenericPassword({ service: TOKEN_SERVICE });
    } catch {
      // Ignore
    }
    await storage.removeItem(FALLBACK_TOKEN_KEY);
  },

  async saveRefreshToken(refreshToken: string): Promise<void> {
    try {
      await Keychain.setGenericPassword('auth_refresh', refreshToken, {
        service: REFRESH_TOKEN_SERVICE,
      });
    } catch {
      await storage.setItem(FALLBACK_REFRESH_KEY, refreshToken);
    }
  },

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

  async clearAllTokens(): Promise<void> {
    await this.removeToken();
    try {
      await Keychain.resetGenericPassword({ service: REFRESH_TOKEN_SERVICE });
    } catch {
      // Ignore
    }
    await storage.removeItem(FALLBACK_REFRESH_KEY);
  },
};

export const secureToken = secureStorage;
export default secureStorage;
