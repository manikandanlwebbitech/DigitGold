/**
 * Jest Mock for react-native-keychain
 */

const mockStorage = new Map();

const mockKeychain = {
  SECURITY_LEVEL_ANY: 'SECURITY_LEVEL_ANY',
  SECURITY_LEVEL_SECURE_SOFTWARE: 'SECURITY_LEVEL_SECURE_SOFTWARE',
  SECURITY_LEVEL_SECURE_HARDWARE: 'SECURITY_LEVEL_SECURE_HARDWARE',

  setGenericPassword: jest.fn(async (username, password, options) => {
    const service = options?.service || 'default';
    mockStorage.set(service, { username, password });
    return true;
  }),

  getGenericPassword: jest.fn(async (options) => {
    const service = options?.service || 'default';
    const credentials = mockStorage.get(service);
    if (credentials) {
      return credentials;
    }
    return false;
  }),

  resetGenericPassword: jest.fn(async (options) => {
    const service = options?.service || 'default';
    mockStorage.delete(service);
    return true;
  }),

  hasInternetCredentials: jest.fn().mockResolvedValue(false),
  setInternetCredentials: jest.fn().mockResolvedValue(true),
  getInternetCredentials: jest.fn().mockResolvedValue(false),
  resetInternetCredentials: jest.fn().mockResolvedValue(true),
};

module.exports = mockKeychain;
