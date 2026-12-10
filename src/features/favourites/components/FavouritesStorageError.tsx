import { StyleSheet, View } from 'react-native';
import { AppButton } from '../../../components/AppButton';
import { AppText } from '../../../components/AppText';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { useTheme } from '../../../theme/ThemeProvider';
import { radius, spacing } from '../../../theme/tokens';
import { selectFavouritesHydrationError, selectFavouritesPersistenceError } from '../favouritesSelectors';
import { favouritesActions } from '../favouritesSlice';

export function FavouritesStorageError() {
  const hydrationError = useAppSelector(selectFavouritesHydrationError);
  const persistenceError = useAppSelector(selectFavouritesPersistenceError);
  const dispatch = useAppDispatch();
  const colors = useTheme();
  const message = hydrationError ?? persistenceError;
  if (!message) return null;

  return (
    <View style={[styles.banner, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <AppText accessibilityRole="alert" accessibilityLiveRegion="polite">{message}</AppText>
      <AppButton
        variant="secondary"
        label={hydrationError ? 'Retry loading favourites' : 'Retry saving favourites'}
        onPress={() => dispatch(hydrationError ? favouritesActions.retryHydration() : favouritesActions.retrySave())}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { gap: spacing.sm, padding: spacing.md, borderRadius: radius.input, borderWidth: 1 },
});
