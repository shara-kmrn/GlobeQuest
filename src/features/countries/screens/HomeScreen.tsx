import { useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppButton } from '../../../components/AppButton';
import { AppText } from '../../../components/AppText';
import { BrandHeader } from '../../../components/BrandHeader';
import { ScreenContainer } from '../../../components/ScreenContainer';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { useTheme } from '../../../theme/ThemeProvider';
import { radius, spacing } from '../../../theme/tokens';
import { authApi, authErrorMessage } from '../../auth/authApi';

export function HomeScreen() {
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const colors = useTheme();
  const [logout, { isLoading, error }] = authApi.useLogoutMutation();
  const signingOut = useRef(false);

  async function signOut() {
    if (signingOut.current) return;
    signingOut.current = true;
    try {
      const result = await logout();
      if ('data' in result) dispatch(authApi.util.resetApiState());
    } finally {
      signingOut.current = false;
    }
  }

  return (
    <ScreenContainer scroll edges={['top', 'left', 'right']} contentStyle={styles.screen}>
      <BrandHeader />
      <View style={[styles.hero, { backgroundColor: colors.secondary }]}>
        <AppText variant="display" tone="onSecondary" accessibilityRole="header">Hello, {user?.firstName}!</AppText>
        <AppText tone="onSecondary">Discover Your Next Destination</AppText>
      </View>
      <AppText>Country discovery will be available in the next phase.</AppText>
      {error && (
        <AppText tone="error" accessibilityRole="alert" accessibilityLiveRegion="polite">
          {authErrorMessage(error, 'Could not sign out. Try again.')}
        </AppText>
      )}
      <AppButton label="Log out" variant="secondary" loading={isLoading} onPress={signOut} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: spacing.xl },
  hero: { borderRadius: radius.card, gap: spacing.sm, padding: spacing.xl },
});
