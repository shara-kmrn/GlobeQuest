import { useCallback, useEffect, useMemo, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { StyleSheet } from 'react-native';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { ScreenContainer } from '../components/ScreenContainer';
import { authApi } from '../features/auth/authApi';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { useTheme, useThemeMode } from '../theme/ThemeProvider';
import { AuthNavigator } from './AuthNavigator';
import { MainNavigator } from './MainNavigator';

export function RootNavigator() {
  const { initialization, user, sessionError } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const started = useRef(false);
  const colors = useTheme();
  const { mode, hydrated } = useThemeMode();
  const navigationTheme = useMemo(() => ({
    ...(mode === 'dark' ? DarkTheme : DefaultTheme),
    colors: {
      primary: colors.primary, background: colors.background, card: colors.surface,
      text: colors.text, border: colors.border, notification: colors.error,
    },
  }), [mode, colors]);

  const restore = useCallback(() => {
    void dispatch(authApi.endpoints.restoreSession.initiate(undefined, { track: false }));
  }, [dispatch]);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    restore();
  }, [restore]);

  const statusBar = <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />;

  if (!hydrated || initialization !== 'ready') {
    return (
      <ScreenContainer contentStyle={styles.center}>
        {statusBar}
        {!hydrated ? <LoadingState label="Starting GlobeQuest…" /> : initialization === 'failed' ? (
          <ErrorState title="Could not restore your session"
            message={sessionError ?? 'Try again to continue.'} onRetry={restore} />
        ) : <LoadingState label="Restoring your session…" />}
      </ScreenContainer>
    );
  }

  return (
    <>
      {statusBar}
      <NavigationContainer theme={navigationTheme}>
        {user ? <MainNavigator /> : <AuthNavigator />}
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({ center: { justifyContent: 'center' } });
