import { secureStorage } from '../storage/secureStorage';

export const tokenManager = {
  async getAccessToken(): Promise<string | null> {
    return await secureStorage.getToken();
  },

  async setAccessToken(token: string): Promise<void> {
    await secureStorage.saveToken(token);
  },

  async getRefreshToken(): Promise<string | null> {
    return await secureStorage.getRefreshToken();
  },

  async setRefreshToken(refreshToken: string): Promise<void> {
    await secureStorage.saveRefreshToken(refreshToken);
  },

  async clearTokens(): Promise<void> {
    await secureStorage.clearAllTokens();
  },

  async hasValidToken(): Promise<boolean> {
    const token = await this.getAccessToken();
    return !!token && token.trim().length > 0;
  },
};

export default tokenManager;
