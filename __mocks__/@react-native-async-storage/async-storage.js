/**
 * Jest In-Memory Mock for @react-native-async-storage/async-storage
 */

let storage = {};

const AsyncStorage = {
  setItem: jest.fn(async (key, value) => {
    storage[key] = String(value);
  }),

  getItem: jest.fn(async (key) => {
    return Object.prototype.hasOwnProperty.call(storage, key) ? storage[key] : null;
  }),

  removeItem: jest.fn(async (key) => {
    delete storage[key];
  }),

  clear: jest.fn(async () => {
    storage = {};
  }),

  getAllKeys: jest.fn(async () => {
    return Object.keys(storage);
  }),

  multiGet: jest.fn(async (keys) => {
    return keys.map((key) => [key, storage[key] || null]);
  }),

  multiSet: jest.fn(async (keyValuePairs) => {
    for (const [key, value] of keyValuePairs) {
      storage[key] = String(value);
    }
  }),

  multiRemove: jest.fn(async (keys) => {
    for (const key of keys) {
      delete storage[key];
    }
  }),
};

module.exports = AsyncStorage;
