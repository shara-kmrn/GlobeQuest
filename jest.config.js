const { transformIgnorePatterns } = require('jest-expo/jest-preset');

module.exports = {
  preset: 'jest-expo',
  testMatch: ['<rootDir>/__tests__/**/*.test.[jt]s?(x)'],
  // Cold native-mock transforms can exceed Jest's 5-second default on Windows.
  testTimeout: 20000,
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  // The React Native export condition can select ESM builds from Redux dependencies.
  transformIgnorePatterns: transformIgnorePatterns.map((pattern, index) =>
    index === 0 ? pattern.replace('standard-navigation', 'standard-navigation|immer|react-redux') : pattern,
  ),
  collectCoverageFrom: ['src/**/*.{ts,tsx}'],
  coverageReporters: ['text-summary', 'html', 'lcov'],
};
