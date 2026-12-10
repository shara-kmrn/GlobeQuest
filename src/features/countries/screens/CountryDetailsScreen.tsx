import type { RouteProp } from '@react-navigation/native';
import { StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { EmptyState } from '../../../components/EmptyState';
import { ErrorState } from '../../../components/ErrorState';
import { LoadingState } from '../../../components/LoadingState';
import { ScreenContainer } from '../../../components/ScreenContainer';
import type { HomeStackParamList } from '../../../navigation/types';
import { useTheme } from '../../../theme/ThemeProvider';
import { iconSize, radius, spacing } from '../../../theme/tokens';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import { FavouritesStorageError } from '../../favourites/components/FavouritesStorageError';
import { CountryFlag } from '../components/CountryFlag';
import { CountryInfoRow } from '../components/CountryInfoRow';
import { countryErrorMessage, useGetCountryByCodeQuery } from '../countriesApi';
import { formatCountryNumber } from '../countryUtils';

export function CountryDetailsScreen({ route }: { route: RouteProp<HomeStackParamList, 'CountryDetails'> }) {
  const colors = useTheme();
  const { currentData: country, isFetching, isError, error, refetch } = useGetCountryByCodeQuery(route.params.countryCode);
  const edges = ['left', 'right'] as const;

  if (!country) {
    return (
      <ScreenContainer scroll edges={edges} contentStyle={styles.center}>
        {isFetching ? <LoadingState label="Loading country details…" /> : isError ? (
          <ErrorState title="Could not load country details" message={countryErrorMessage(error)} onRetry={() => void refetch()} />
        ) : (
          <EmptyState icon="map-pin" title="Country unavailable" message="Go back and choose another country." />
        )}
      </ScreenContainer>
    );
  }

  const area = formatCountryNumber(country.area);
  const currencies = Object.entries(country.currencies)
    .map(([code, currency]) => currency.name ? `${currency.name} (${code})` : code);

  return (
    <ScreenContainer scroll edges={edges} contentStyle={styles.screen}>
      <CountryFlag flags={country.flags} label={`Flag of ${country.name.common}`} iconSize={iconSize.large} style={styles.flag} />
      <View style={styles.heading}>
        <AppText variant="display" accessibilityRole="header">{country.name.common}</AppText>
        <AppText>{country.name.official ?? 'Official name unavailable'}</AppText>
      </View>
      <FavouriteButton country={country} showLabel />
      <FavouritesStorageError />

      {isFetching && <LoadingState label="Refreshing country details…" />}
      {isError && (
        <ErrorState title="Could not refresh country details" message={countryErrorMessage(error)} onRetry={() => void refetch()} />
      )}

      <View style={[styles.info, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <AppText variant="title" accessibilityRole="header" style={styles.infoTitle}>Country at a glance</AppText>
        <CountryInfoRow icon="map-pin" label="Capital" value={country.capital.join(', ') || undefined} />
        <CountryInfoRow icon="globe" label="Region" value={country.region} />
        <CountryInfoRow icon="map" label="Subregion" value={country.subregion} />
        <CountryInfoRow icon="users" label="Population" value={formatCountryNumber(country.population)} />
        <CountryInfoRow icon="maximize" label="Area" value={area === undefined ? undefined : `${area} km²`} />
        <CountryInfoRow icon="credit-card" label="Currencies" value={currencies.join(', ') || undefined} />
        <CountryInfoRow icon="message-circle" label="Languages" value={Object.values(country.languages).join(', ') || undefined} />
        <CountryInfoRow icon="clock" label="Time zones" value={country.timezones.join(', ') || undefined} />
        <CountryInfoRow icon="compass" label="Continents" value={country.continents.join(', ') || undefined} />
        <CountryInfoRow icon="navigation" label="Border country codes" value={country.borders.join(', ') || 'None listed'} />
        <CountryInfoRow icon="anchor" label="Landlocked" value={country.landlocked === undefined ? undefined : country.landlocked ? 'Yes' : 'No'} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: { width: '100%', maxWidth: 680, alignSelf: 'center', gap: spacing.xl },
  center: { justifyContent: 'center' },
  flag: { width: '100%', aspectRatio: 16 / 9, borderRadius: radius.card },
  heading: { gap: spacing.xs },
  info: { padding: spacing.lg, borderWidth: 1, borderRadius: radius.card },
  infoTitle: { marginBottom: spacing.md },
});
