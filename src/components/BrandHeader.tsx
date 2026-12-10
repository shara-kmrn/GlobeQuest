import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, View } from 'react-native';
import { useTheme, useThemeMode } from '../theme/ThemeProvider';
import { iconSize, spacing } from '../theme/tokens';
import { AppText } from './AppText';
import { IconButton } from './IconButton';

export function BrandHeader() {
  const colors = useTheme();
  const { mode, toggleMode } = useThemeMode();
  const dark = mode === 'dark';

  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <Feather name="globe" size={iconSize.normal} color={colors.primary} accessible={false} />
        <AppText variant="label" style={styles.brandName}>GlobeQuest</AppText>
      </View>
      {toggleMode && (
        <IconButton
          icon={dark ? 'sun' : 'moon'}
          accessibilityLabel={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          onPress={toggleMode}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexShrink: 1 },
  brandName: { flexShrink: 1 },
});
