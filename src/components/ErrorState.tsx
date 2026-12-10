import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { iconSize, spacing } from '../theme/tokens';
import { AppButton } from './AppButton';
import { AppText } from './AppText';

export interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorState({
  title = 'Something went wrong', message, onRetry, retryLabel = 'Try again',
}: ErrorStateProps) {
  const colors = useTheme();

  return (
    <View style={styles.container}>
      <Feather name="alert-circle" size={iconSize.large} color={colors.error} accessible={false} />
      <AppText variant="title" accessibilityRole="header" style={styles.center}>{title}</AppText>
      <AppText accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.center}>
        {message}
      </AppText>
      {onRetry && <AppButton variant="secondary" label={retryLabel} onPress={onRetry} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: spacing.sm, padding: spacing.xl },
  center: { textAlign: 'center' },
});
