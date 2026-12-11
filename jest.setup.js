jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

jest.mock('@expo/vector-icons/Feather', () => () => null);

beforeEach(async () => {
  const storage = require('@react-native-async-storage/async-storage');
  await storage.clear();
  jest.clearAllMocks();
  const secureStore = require('expo-secure-store');
  secureStore.getItemAsync.mockReset().mockResolvedValue(null);
  secureStore.setItemAsync.mockReset().mockResolvedValue(undefined);
  secureStore.deleteItemAsync.mockReset().mockResolvedValue(undefined);
  jest.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Unexpected network call in Jest'));
});

afterEach(() => {
  jest.restoreAllMocks();
});
