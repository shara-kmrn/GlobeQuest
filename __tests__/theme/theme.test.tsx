import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { Pressable, Text } from 'react-native';
import { ThemeProvider, useThemeMode } from '../../src/theme/ThemeProvider';
import { themeStorage } from '../../src/theme/themeStorage';

const key = '@globequest/theme/v1';

test.each([['light', 'light'], ['dark', 'dark'], [null, 'light'], ['{invalid', 'light']])(
  'stored preference %j resolves to %s without writing a default',
  async (stored, expected) => {
    if (stored !== null) await AsyncStorage.setItem(key, stored);
    jest.mocked(AsyncStorage.setItem).mockClear();
    expect(await themeStorage.load()).toBe(expected);
    expect(AsyncStorage.setItem).not.toHaveBeenCalled();
  },
);

function ThemeControls() {
  const { mode, hydrated, error, toggleMode, retry } = useThemeMode();
  return (
    <>
      <Text>{hydrated ? mode : 'Loading preference'}</Text>
      {error && <Text>{error} failure</Text>}
      <Pressable accessibilityRole="button" onPress={toggleMode}><Text>Toggle</Text></Pressable>
      <Pressable accessibilityRole="button" onPress={retry}><Text>Retry</Text></Pressable>
    </>
  );
}

test('the provider hydrates dark before writing and persists the next selection', async () => {
  await AsyncStorage.setItem(key, 'dark');
  jest.mocked(AsyncStorage.setItem).mockClear();
  await render(<ThemeProvider><ThemeControls /></ThemeProvider>);
  expect(await screen.findByText('dark')).toBeOnTheScreen();
  expect(AsyncStorage.setItem).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByRole('button', { name: 'Toggle' }));
  expect(screen.getByText('light')).toBeOnTheScreen();
  await waitFor(() => expect(AsyncStorage.setItem).toHaveBeenCalledWith(key, 'light'));
});

test('a failed save keeps the selected theme visible and can be retried', async () => {
  await render(<ThemeProvider><ThemeControls /></ThemeProvider>);
  await screen.findByText('light');
  jest.mocked(AsyncStorage.setItem).mockRejectedValueOnce(new Error('disk unavailable'));
  await fireEvent.press(screen.getByRole('button', { name: 'Toggle' }));
  expect(await screen.findByText('write failure')).toBeOnTheScreen();
  expect(screen.getByText('dark')).toBeOnTheScreen();
  await fireEvent.press(screen.getByRole('button', { name: 'Retry' }));
  await waitFor(() => expect(screen.queryByText('write failure')).toBeNull());
  expect(await themeStorage.load()).toBe('dark');
});
