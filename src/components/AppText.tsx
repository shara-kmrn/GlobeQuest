import { Text, type TextProps } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { typography, type ThemeColors } from '../theme/tokens';

export interface AppTextProps extends TextProps {
  variant?: keyof typeof typography;
  tone?: keyof ThemeColors;
}

export function AppText({ variant = 'body', tone = 'text', style, ...props }: AppTextProps) {
  const colors = useTheme();
  return <Text {...props} style={[typography[variant], { color: colors[tone] }, style]} />;
}
