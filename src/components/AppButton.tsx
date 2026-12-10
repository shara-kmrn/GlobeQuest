import { ActivityIndicator, Pressable, StyleSheet, type PressableProps } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { radius, spacing, touchTarget } from '../theme/tokens';
import { AppText } from './AppText';

export interface AppButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  label: string;
  variant?: 'primary' | 'secondary';
  loading?: boolean;
}

export function AppButton({
  label, variant = 'primary', loading = false, disabled = false,
  accessibilityLabel = label, accessibilityState, ...props
}: AppButtonProps) {
  const colors = useTheme();
  const primary = variant === 'primary';
  const unavailable = disabled || loading;
  const tone = primary ? 'onPrimary' : 'text';

  return (
    <Pressable
      {...props}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ ...accessibilityState, busy: loading, disabled: unavailable }}
      disabled={unavailable}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: primary ? colors.primary : colors.surface,
          borderColor: primary ? colors.primary : colors.controlBorder,
        },
        (pressed || disabled) && styles.dimmed,
      ]}
    >
      {loading && <ActivityIndicator color={colors[tone]} accessible={false} />}
      <AppText tone={tone} variant="label" style={styles.label}>{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: touchTarget,
    minWidth: touchTarget,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.input,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
  },
  label: { textAlign: 'center', flexShrink: 1 },
  dimmed: { opacity: 0.65 },
});
