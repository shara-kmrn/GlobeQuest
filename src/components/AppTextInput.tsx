import { useState, type ComponentRef, type ReactNode, type Ref } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { useTheme, useThemeMode } from '../theme/ThemeProvider';
import { iconSize, radius, spacing, touchTarget, typography } from '../theme/tokens';
import { AppText } from './AppText';
import type { FeatherIconName } from './IconButton';

export interface AppTextInputProps extends TextInputProps {
  ref?: Ref<ComponentRef<typeof TextInput>>;
  label: string;
  error?: string;
  icon?: FeatherIconName;
  trailingAction?: ReactNode;
}

export function AppTextInput({
  label, error, icon, trailingAction, style, editable = true, onFocus, onBlur,
  accessibilityLabel = label, accessibilityHint, accessibilityState, ...props
}: AppTextInputProps) {
  const colors = useTheme();
  const { mode } = useThemeMode();
  const [focused, setFocused] = useState(false);
  const borderColor = error ? colors.error : focused ? colors.primary : colors.controlBorder;

  return (
    <View style={styles.field}>
      <AppText variant="label">{label}</AppText>
      <View style={[styles.control, !editable && styles.disabled, { borderColor, backgroundColor: colors.surface }]}>
        {icon && <Feather name={icon} size={iconSize.small} color={colors.muted} accessible={false} />}
        <TextInput
          keyboardAppearance={mode}
          {...props}
          editable={editable}
          accessibilityLabel={accessibilityLabel}
          accessibilityHint={[accessibilityHint, error].filter(Boolean).join('. ') || undefined}
          accessibilityState={{ ...accessibilityState, disabled: !editable }}
          placeholderTextColor={colors.muted}
          selectionColor={colors.primary}
          onFocus={(event) => { setFocused(true); onFocus?.(event); }}
          onBlur={(event) => { setFocused(false); onBlur?.(event); }}
          style={[styles.input, { color: colors.text }, style]}
        />
        {trailingAction}
      </View>
      {error && <AppText variant="caption" tone="error" accessibilityRole="alert" accessibilityLiveRegion="polite">{error}</AppText>}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.sm },
  disabled: { opacity: 0.65 },
  control: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.input,
    borderWidth: 1,
  },
  input: {
    ...typography.body,
    flex: 1,
    minHeight: touchTarget,
    paddingVertical: spacing.md,
  },
});
