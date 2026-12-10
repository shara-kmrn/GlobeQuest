import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { spacing } from '../theme/tokens';
import { AppText } from './AppText';

export interface LoadingStateProps {
  label?: string;
}

export function LoadingState({ label = 'Loading…' }: LoadingStateProps) {
  const colors = useTheme();

  return (
    <View style={styles.container} accessible accessibilityLabel={label}
      accessibilityRole="progressbar" accessibilityState={{ busy: true }} accessibilityLiveRegion="polite">
      <ActivityIndicator color={colors.primary} accessible={false} />
      <AppText style={styles.label}>{label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: spacing.sm, padding: spacing.xl },
  label: { textAlign: 'center' },
});
