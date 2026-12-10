import { useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { StatusBar } from 'expo-status-bar';
import { Keyboard, StyleSheet, View } from 'react-native';
import { initialWindowMetrics, SafeAreaProvider } from 'react-native-safe-area-context';
import { AppButton } from './src/components/AppButton';
import { AppText } from './src/components/AppText';
import { AppTextInput } from './src/components/AppTextInput';
import { IconButton } from './src/components/IconButton';
import { ScreenContainer } from './src/components/ScreenContainer';
import { ThemeProvider, useTheme } from './src/theme/ThemeProvider';
import { iconSize, radius, shadows, spacing, type ThemeMode } from './src/theme/tokens';

export default function App() {
  const [mode, setMode] = useState<ThemeMode>('light');

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <ThemeProvider mode={mode}>
        <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
        <ComponentPreview mode={mode} onToggleTheme={() => setMode(mode === 'light' ? 'dark' : 'light')} />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

interface ComponentPreviewProps {
  mode: ThemeMode;
  onToggleTheme: () => void;
}

function ComponentPreview({ mode, onToggleTheme }: ComponentPreviewProps) {
  const colors = useTheme();
  const [destination, setDestination] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const name = destination.trim();
  const error = submitted && !name ? 'Enter a destination to continue.' : undefined;

  function previewDestination() {
    Keyboard.dismiss();
    setSubmitted(true);
  }

  function updateDestination(value: string) {
    setDestination(value);
    setSubmitted(false);
  }

  return (
    <ScreenContainer scroll contentStyle={styles.screen}>
      <View style={styles.header}>
        <View style={styles.brand}>
          <Feather name="globe" size={iconSize.normal} color={colors.primary} accessible={false} />
          <AppText variant="label" style={styles.brandName}>GlobeQuest</AppText>
        </View>
        <IconButton
          icon={mode === 'light' ? 'moon' : 'sun'}
          accessibilityLabel={mode === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          onPress={onToggleTheme}
        />
      </View>

      <View style={[styles.hero, { backgroundColor: colors.secondary }]}>
        <View style={[styles.heroIcon, { backgroundColor: colors.accent }]}>
          <Feather name="compass" size={iconSize.large} color={colors.onAccent} accessible={false} />
        </View>
        <AppText variant="display" tone="onSecondary" accessibilityRole="header">
          Discover Your Next Destination
        </AppText>
      </View>

      <View style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border, shadowColor: colors.shadow },
      ]}>
        <AppText variant="title" accessibilityRole="header">Destination preview</AppText>
        <AppTextInput
          label="Destination"
          icon="map-pin"
          placeholder="e.g. Sri Lanka"
          autoCapitalize="words"
          returnKeyType="done"
          value={destination}
          error={error}
          onChangeText={updateDestination}
          onSubmitEditing={previewDestination}
        />
        <AppButton label="Preview destination" onPress={previewDestination} />
        <AppButton
          label="Reset preview"
          variant="secondary"
          disabled={!destination && !submitted}
          onPress={() => updateDestination('')}
        />
        {submitted && !!name && (
          <AppText tone="successText" accessibilityLiveRegion="polite">Selected destination: {name}</AppText>
        )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: spacing.xl },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexShrink: 1 },
  brandName: { flexShrink: 1 },
  hero: { borderRadius: radius.card, padding: spacing.xl, paddingVertical: spacing.xxl, gap: spacing.lg },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: radius.round,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    ...shadows.card,
    borderWidth: 1,
    borderRadius: radius.card,
    padding: spacing.lg,
    gap: spacing.lg,
  },
});
