import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ThemeMode } from './tokens';

const key = '@globequest/theme/v1';
let lastWrite = Promise.resolve();

export function parseThemeMode(value: string | null): ThemeMode {
  return value === 'dark' ? 'dark' : 'light';
}

export const themeStorage = {
  async load(): Promise<ThemeMode> {
    await lastWrite;
    return parseThemeMode(await AsyncStorage.getItem(key));
  },
  save(mode: ThemeMode): Promise<void> {
    const write = lastWrite.then(() => AsyncStorage.setItem(key, mode));
    // Report this failure to the caller and keep later writes runnable.
    lastWrite = write.catch(() => undefined);
    return write;
  },
};
