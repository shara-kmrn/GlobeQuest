import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { initialWindowMetrics, SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { RootNavigator } from './src/navigation/RootNavigator';
import { store } from './src/store/store';
import { ThemeProvider } from './src/theme/ThemeProvider';
import type { ThemeMode } from './src/theme/tokens';

export default function App() {
  const [mode, setMode] = useState<ThemeMode>('light');

  return (
    <Provider store={store}>
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <ThemeProvider mode={mode} toggleMode={() => setMode((current) => current === 'light' ? 'dark' : 'light')}>
          <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
          <RootNavigator />
        </ThemeProvider>
      </SafeAreaProvider>
    </Provider>
  );
}
