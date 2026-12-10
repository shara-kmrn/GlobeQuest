import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { iconSize, spacing } from '../theme/tokens';
import { AppText } from './AppText';
import type { FeatherIconName } from './IconButton';

export interface EmptyStateProps {
  title: string;
  message?: string;
  icon?: FeatherIconName;
}

export function EmptyState({ title, message, icon = 'inbox' }: EmptyStateProps) {
  const colors = useTheme();

  return (
    <View style={styles.container}>
      <Feather name={icon} size={iconSize.large} color={colors.primary} accessible={false} />
      <AppText variant="title" accessibilityRole="header" style={styles.center}>{title}</AppText>
      {message && <AppText style={styles.center}>{message}</AppText>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: spacing.sm, padding: spacing.xl },
  center: { textAlign: 'center' },
});
