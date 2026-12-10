import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import type { FeatherIconName } from '../../../components/IconButton';
import { useTheme } from '../../../theme/ThemeProvider';
import { iconSize, spacing } from '../../../theme/tokens';

interface CountryInfoRowProps {
  icon: FeatherIconName;
  label: string;
  value?: string;
}

export function CountryInfoRow({ icon, label, value = 'Not available' }: CountryInfoRowProps) {
  const colors = useTheme();
  return (
    <View style={[styles.row, { borderTopColor: colors.border }]} accessible accessibilityLabel={`${label}. ${value}`}>
      <Feather name={icon} size={iconSize.small} color={colors.primary} accessible={false} />
      <View style={styles.content}>
        <AppText variant="caption" tone="muted">{label}</AppText>
        <AppText>{value}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md, paddingVertical: spacing.md, borderTopWidth: StyleSheet.hairlineWidth },
  content: { flex: 1, gap: spacing.xs },
});
