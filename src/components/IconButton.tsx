import type { ComponentProps } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { Pressable, StyleSheet, type PressableProps } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { iconSize, radius, touchTarget } from '../theme/tokens';

export type FeatherIconName = ComponentProps<typeof Feather>['name'];

export interface IconButtonProps extends Omit<PressableProps, 'children' | 'style' | 'accessibilityLabel'> {
  icon: FeatherIconName;
  accessibilityLabel: string;
}

export function IconButton({ icon, disabled = false, accessibilityState, ...props }: IconButtonProps) {
  const colors = useTheme();

  return (
    <Pressable
      {...props}
      accessibilityRole="button"
      accessibilityState={{ ...accessibilityState, disabled }}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.surface, borderColor: colors.controlBorder },
        (pressed || disabled) && styles.dimmed,
      ]}
    >
      <Feather name={icon} size={iconSize.normal} color={colors.text} accessible={false} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: touchTarget,
    height: touchTarget,
    borderRadius: radius.round,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dimmed: { opacity: 0.65 },
});
