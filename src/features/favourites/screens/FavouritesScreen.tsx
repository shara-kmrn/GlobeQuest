import Feather from '@expo/vector-icons/Feather';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback } from 'react';
import { FlatList, StyleSheet, View, type ListRenderItem } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '../../../components/AppButton';
import { AppText } from '../../../components/AppText';
import { EmptyState } from '../../../components/EmptyState';
import { LoadingState } from '../../../components/LoadingState';
import type { FavouritesStackParamList, MainTabParamList } from '../../../navigation/types';
import { useAppSelector } from '../../../store/hooks';
import { useTheme } from '../../../theme/ThemeProvider';
import { iconSize, radius, spacing } from '../../../theme/tokens';
import { CountryCard } from '../../countries/components/CountryCard';
import { FavouriteButton } from '../components/FavouriteButton';
import { FavouritesStorageError } from '../components/FavouritesStorageError';
import {
  selectAllFavourites, selectFavouritesCount, selectFavouritesHydration, selectFavouritesPersistence,
} from '../favouritesSelectors';
import type { SavedFavourite } from '../favouritesTypes';

type FavouritesScreenProps = CompositeScreenProps<
  NativeStackScreenProps<FavouritesStackParamList, 'SavedDestinations'>,
  BottomTabScreenProps<MainTabParamList, 'Favourites'>
>;

const favouriteKey = (favourite: SavedFavourite) => favourite.cca3;

function FavouriteSeparator() {
  return <View style={styles.separator} />;
}

export function FavouritesScreen({ navigation }: FavouritesScreenProps) {
  const colors = useTheme();
  const favourites = useAppSelector(selectAllFavourites);
  const count = useAppSelector(selectFavouritesCount);
  const hydration = useAppSelector(selectFavouritesHydration);
  const persistence = useAppSelector(selectFavouritesPersistence);

  const openCountry = useCallback((countryCode: string) => {
    navigation.navigate('CountryDetails', { countryCode });
  }, [navigation]);

  const renderFavourite: ListRenderItem<SavedFavourite> = useCallback(({ item }) => (
    <CountryCard country={item} onPress={openCountry} trailingAction={<FavouriteButton country={item} />} />
  ), [openCountry]);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.screen, { backgroundColor: colors.background }]}>
      <FlatList
        data={favourites}
        renderItem={renderFavourite}
        keyExtractor={favouriteKey}
        ItemSeparatorComponent={FavouriteSeparator}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={[styles.hero, { backgroundColor: colors.secondary }]}>
              <View style={[styles.heart, { backgroundColor: colors.accent }]}>
                <Feather name="heart" size={iconSize.normal} color={colors.onAccent} accessible={false} />
              </View>
              <AppText variant="display" tone="onSecondary" accessibilityRole="header">My Favourites</AppText>
              <AppText tone="onSecondary">Your personal travel wishlist</AppText>
              {hydration === 'ready' && (
                <AppText variant="label" tone="accent">{count} saved {count === 1 ? 'destination' : 'destinations'}</AppText>
              )}
            </View>
            {persistence === 'saving' && <AppText variant="caption">Saving favourites…</AppText>}
          </View>
        }
        ListEmptyComponent={
          hydration === 'idle' || hydration === 'loading' ? (
            <LoadingState label="Loading favourites…" />
          ) : hydration === 'ready' ? (
            <View style={styles.empty}>
              <EmptyState icon="heart" title="No favourites yet" message="Save your favourite countries and build your travel wishlist." />
              <AppButton label="Explore Countries" onPress={() => navigation.navigate('Home', { screen: 'Discover', pop: true })} />
            </View>
          ) : undefined
        }
      />
      <View style={styles.storageMessage}><FavouritesStorageError /></View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { width: '100%', maxWidth: 680, alignSelf: 'center', padding: spacing.lg, paddingBottom: spacing.xl },
  header: { gap: spacing.sm, marginBottom: spacing.lg },
  hero: { borderRadius: radius.card, gap: spacing.sm, padding: spacing.xl },
  heart: {
    width: spacing.hero, height: spacing.hero, borderRadius: radius.round,
    alignItems: 'center', justifyContent: 'center', marginBottom: spacing.xs,
  },
  empty: { alignItems: 'center' },
  separator: { height: spacing.sm },
  storageMessage: { width: '100%', maxWidth: 680, alignSelf: 'center', paddingHorizontal: spacing.lg },
});
