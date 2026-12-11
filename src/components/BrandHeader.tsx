import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, View } from 'react-native';
import { useTheme, useThemeMode } from '../theme/ThemeProvider';
import { iconSize, spacing } from '../theme/tokens';
import { AppButton } from './AppButton';
import { AppText } from './AppText';
import { IconButton } from './IconButton';

export function BrandHeader() {
  const colors = useTheme();
  const { mode, hydrated, saving, error, toggleMode, retry } = useThemeMode();
  const dark = mode === 'dark';

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.brand}>
          <Feather name="globe" size={iconSize.normal} color={colors.primary} accessible={false} />
          <AppText variant="label" style={styles.brandName}>GlobeQuest</AppText>
        </View>
        <IconButton
          icon={dark ? 'sun' : 'moon'}
          accessibilityLabel={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          accessibilityState={{ busy: saving }}
          disabled={!hydrated}
          onPress={toggleMode}
        />
      </View>
      {error && (
        <View style={styles.feedback}>
          <AppText variant="caption" accessibilityRole="alert" accessibilityLiveRegion="polite">
            {error === 'read'
              ? 'Could not load your theme preference. Light Mode is active.'
              : 'Could not save your theme preference. Your selection is active for this session.'}
          </AppText>
          <AppButton
            label={error === 'read' ? 'Retry loading theme' : 'Retry saving theme'}
            variant="secondary"
            onPress={retry}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  feedback: { alignItems: 'flex-start', gap: spacing.sm },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexShrink: 1 },
  brandName: { flexShrink: 1 },
});
