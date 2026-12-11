import Feather from '@expo/vector-icons/Feather';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, View, type ListRenderItem } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../../../components/AppButton';
import { AppText } from '../../../components/AppText';
import { BrandHeader } from '../../../components/BrandHeader';
import { EmptyState } from '../../../components/EmptyState';
import { ErrorState } from '../../../components/ErrorState';
import { LoadingState } from '../../../components/LoadingState';
import type { HomeStackParamList } from '../../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { useTheme } from '../../../theme/ThemeProvider';
import { iconSize, radius, spacing } from '../../../theme/tokens';
import { authApi, authErrorMessage } from '../../auth/authApi';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import { FavouritesStorageError } from '../../favourites/components/FavouritesStorageError';
import { CountrySearchBar } from '../../search/components/CountrySearchBar';
import { RegionFilterChips } from '../../search/components/RegionFilterChips';
import { SearchEmptyState } from '../../search/components/SearchEmptyState';
import type { RegionFilter } from '../../search/searchTypes';
import { availableRegions, filterCountries, normalizeSearch } from '../../search/searchUtils';
import { useDebounce } from '../../search/useDebounce';
import { CountryCard } from '../components/CountryCard';
import { countryErrorMessage, useGetCountriesQuery } from '../countriesApi';
import type { CountrySummary } from '../countryTypes';

const countryKey = (country: CountrySummary) => country.cca3;
const emptyCountries: readonly CountrySummary[] = [];
const searchDelayMs = 500;

function CountrySeparator() {
  return <View style={styles.separator} />;
}

export function HomeScreen({ navigation }: NativeStackScreenProps<HomeStackParamList, 'Discover'>) {
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const colors = useTheme();
  const [logout, { isLoading: loggingOut, error: logoutError }] = authApi.useLogoutMutation();
  const signingOut = useRef(false);
  const { data, error, isError, isFetching, refetch } = useGetCountriesQuery();
  const [refreshing, setRefreshing] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [region, setRegion] = useState<RegionFilter>('All');
  const [debouncedInput, applySearchImmediately] = useDebounce(searchInput, searchDelayMs);
  const query = normalizeSearch(debouncedInput);
  const pendingSearch = normalizeSearch(searchInput) !== query;
  const hasFilters = query !== '' || region !== 'All';
  const countries = useMemo(
    () => data?.slice().sort((a, b) => a.name.common.localeCompare(b.name.common)) ?? emptyCountries,
    [data],
  );
  const regions = useMemo(() => availableRegions(countries), [countries]);
  const matches = useMemo(() => filterCountries(countries, query, region), [countries, query, region]);
  const showSearchEmpty = countries.length > 0 && hasFilters && !pendingSearch && matches.length === 0;
  const countryCount = `${matches.length} ${matches.length === 1 ? 'country' : 'countries'}`;
  const listRef = useRef<FlatList<CountrySummary>>(null);
  const scrollOffset = useRef(0);
  const controlsOffset = useRef(0);

  useEffect(() => {
    if (scrollOffset.current > controlsOffset.current && listRef.current) {
      listRef.current.scrollToOffset({ offset: controlsOffset.current, animated: false });
    }
  }, [query, region]);

  const openCountry = useCallback((countryCode: string) => {
    navigation.navigate('CountryDetails', { countryCode });
  }, [navigation]);

  const renderCountry: ListRenderItem<CountrySummary> = useCallback(({ item }) => (
    <CountryCard country={item} onPress={openCountry} trailingAction={<FavouriteButton country={item} />} />
  ), [openCountry]);

  function updateSearch(value: string) {
    setSearchInput(value);
    if (!normalizeSearch(value)) applySearchImmediately('');
  }

  function clearSearch() {
    updateSearch('');
  }

  function clearFilters() {
    clearSearch();
    setRegion('All');
  }

  async function refresh() {
    setRefreshing(true);
    try {
      await refetch();
    } finally {
      setRefreshing(false);
    }
  }

  async function signOut() {
    if (signingOut.current) return;
    signingOut.current = true;
    try {
      const result = await logout();
      if ('data' in result) dispatch(authApi.util.resetApiState());
    } finally {
      signingOut.current = false;
    }
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <FlatList
        ref={listRef}
        data={matches}
        renderItem={renderCountry}
        keyExtractor={countryKey}
        ItemSeparatorComponent={CountrySeparator}
        contentContainerStyle={styles.content}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        onScroll={({ nativeEvent }) => { scrollOffset.current = nativeEvent.contentOffset.y; }}
        scrollEventThrottle={32}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} colors={[colors.primary]} />
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <BrandHeader />
            <View style={[styles.hero, { backgroundColor: colors.secondary }]}>
              <View style={[styles.heroIcon, { backgroundColor: colors.accent }]}>
                <Feather name="compass" size={iconSize.normal} color={colors.onAccent} accessible={false} />
              </View>
              <AppText variant="label" tone="accent">Hello, {user?.firstName}!</AppText>
              <AppText variant="display" tone="onSecondary" accessibilityRole="header">Discover Your Next Destination</AppText>
            </View>
            {logoutError && (
              <AppText tone="error" accessibilityRole="alert" accessibilityLiveRegion="polite">
                {authErrorMessage(logoutError, 'Could not sign out. Try again.')}
              </AppText>
            )}
            <View style={styles.logout}>
              <AppButton label="Log out" variant="secondary" loading={loggingOut} onPress={signOut} />
            </View>
            <View
              style={styles.search}
              onLayout={({ nativeEvent }) => { controlsOffset.current = nativeEvent.layout.y + spacing.lg; }}
            >
              <CountrySearchBar value={searchInput} onChangeText={updateSearch} onClear={clearSearch} />
              <RegionFilterChips options={regions} selected={region} onSelect={setRegion} />
              <View style={styles.section}>
                <AppText variant="title" accessibilityRole="header">
                  {query ? 'Search Results' : hasFilters ? 'Filtered Countries' : 'Explore Countries'}
                </AppText>
                {data !== undefined && (
                  <AppText variant="caption" accessibilityLiveRegion="polite">
                    {pendingSearch ? 'Updating results…' : hasFilters ? `${countryCount} found` : countryCount}
                  </AppText>
                )}
              </View>
              {hasFilters && !showSearchEmpty && (
                <View style={styles.reset}>
                  <AppButton label="Clear Filters" variant="secondary" onPress={clearFilters} />
                </View>
              )}
            </View>
            {isFetching && data !== undefined && !refreshing && <LoadingState label="Updating countries…" />}
            {isError && (
              <ErrorState
                title={data === undefined ? 'Could not load countries' : 'Could not refresh countries'}
                message={countryErrorMessage(error)}
                onRetry={() => void refetch()}
              />
            )}
          </View>
        }
        ListEmptyComponent={
          isFetching && data === undefined ? <LoadingState label="Loading countries…" /> : showSearchEmpty ? (
            <SearchEmptyState onClearFilters={clearFilters} />
          ) : !isError && data !== undefined && countries.length === 0 ? (
            <EmptyState icon="globe" title="No country data available" message="Pull down to refresh the list." />
          ) : undefined
        }
      />
      <View style={styles.storageMessage}><FavouritesStorageError /></View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { width: '100%', maxWidth: 680, alignSelf: 'center', padding: spacing.lg, paddingBottom: spacing.xl },
  header: { gap: spacing.lg, marginBottom: spacing.md },
  hero: { borderRadius: radius.card, gap: spacing.sm, padding: spacing.xl },
  heroIcon: {
    width: spacing.hero, height: spacing.hero, borderRadius: radius.round,
    alignItems: 'center', justifyContent: 'center', marginBottom: spacing.xs,
  },
  logout: { alignSelf: 'flex-start' },
  search: { gap: spacing.lg },
  reset: { alignSelf: 'flex-start' },
  section: { flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap', justifyContent: 'space-between', gap: spacing.sm },
  separator: { height: spacing.sm },
  storageMessage: { width: '100%', maxWidth: 680, alignSelf: 'center', paddingHorizontal: spacing.lg },
});
