import Feather from '@expo/vector-icons/Feather';
import { memo, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { useTheme } from '../../../theme/ThemeProvider';
import { iconSize, radius, spacing, touchTarget } from '../../../theme/tokens';
import type { CountrySummary } from '../countryTypes';
import { formatCountryNumber } from '../countryUtils';
import { CountryFlag } from './CountryFlag';

interface CountryCardProps {
  country: CountrySummary;
  onPress: (countryCode: string) => void;
  trailingAction?: ReactNode;
}

export const CountryCard = memo(function CountryCard({ country, onPress, trailingAction }: CountryCardProps) {
  const colors = useTheme();
  const capital = country.capital.join(', ') || 'Capital unavailable';
  const region = country.region ?? 'Region unavailable';
  const population = formatCountryNumber(country.population);

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={[country.name.common, capital, region, population && `Population ${population}`].filter(Boolean).join('. ')}
        accessibilityHint="Opens country details"
        onPress={() => onPress(country.cca3)}
        style={({ pressed }) => [styles.main, pressed && styles.pressed]}
      >
        <CountryFlag flags={country.flags} iconSize={iconSize.small} style={styles.flag} />
        <View style={styles.text}>
          <AppText variant="label">{country.name.common}</AppText>
          <AppText variant="caption" tone="muted">{capital} · {region}</AppText>
          {population && <AppText variant="caption" tone="muted">Population {population}</AppText>}
        </View>
        <Feather name="chevron-right" size={iconSize.small} color={colors.primary} accessible={false} />
      </Pressable>
      {trailingAction && <View style={styles.action}>{trailingAction}</View>}
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', alignItems: 'center', borderRadius: radius.input, borderWidth: 1,
  },
  main: {
    flex: 1, flexDirection: 'row', alignItems: 'center', minHeight: touchTarget, minWidth: touchTarget,
    padding: spacing.md, gap: spacing.sm, borderRadius: radius.input,
  },
  action: { paddingEnd: spacing.md, paddingVertical: spacing.xs },
  pressed: { opacity: 0.75 },
  flag: { width: '21%', maxWidth: 80, aspectRatio: 3 / 2, borderRadius: radius.input },
  text: { flex: 1, gap: spacing.xs },
});
