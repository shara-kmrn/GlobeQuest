import type { PropsWithChildren } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { BrandHeader } from '../../../components/BrandHeader';
import { ScreenContainer } from '../../../components/ScreenContainer';
import { useTheme } from '../../../theme/ThemeProvider';
import { radius, spacing, touchTarget } from '../../../theme/tokens';

interface AuthScreenProps extends PropsWithChildren {
  title: string;
  description: string;
}

export function AuthScreen({ title, description, children }: AuthScreenProps) {
  const colors = useTheme();

  return (
    <ScreenContainer scroll contentStyle={styles.screen}>
      <BrandHeader />
      <View style={[styles.hero, { backgroundColor: colors.secondary }]}>
        <View style={[styles.accent, { backgroundColor: colors.accent }]} />
        <AppText variant="display" tone="onSecondary" accessibilityRole="header">{title}</AppText>
        <AppText tone="onSecondary">{description}</AppText>
      </View>
      <View style={[styles.form, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {children}
      </View>
    </ScreenContainer>
  );
}

export function AuthLink({ label, onPress, disabled }: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.link, (pressed || disabled) && styles.dimmed]}
    >
      <AppText variant="label" tone="primary">{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: spacing.xl },
  hero: { borderRadius: radius.card, padding: spacing.xl, gap: spacing.sm },
  accent: { height: spacing.xs, width: spacing.xxl, borderRadius: radius.round, marginBottom: spacing.xs },
  form: { borderWidth: 1, borderRadius: radius.card, padding: spacing.lg, gap: spacing.lg },
  link: { minHeight: touchTarget, minWidth: touchTarget, alignItems: 'center', justifyContent: 'center' },
  dimmed: { opacity: 0.65 },
});
