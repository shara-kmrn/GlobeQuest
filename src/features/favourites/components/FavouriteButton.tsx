import Feather from '@expo/vector-icons/Feather';
import { Pressable, StyleSheet } from 'react-native';
import { AppText } from '../../../components/AppText';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { useTheme } from '../../../theme/ThemeProvider';
import { iconSize, radius, spacing, touchTarget } from '../../../theme/tokens';
import type { CountrySummary } from '../../countries/countryTypes';
import { selectFavouritesHydration, selectIsFavourite } from '../favouritesSelectors';
import { favouritesActions } from '../favouritesSlice';

interface FavouriteButtonProps {
  country: CountrySummary;
  showLabel?: boolean;
}

export function FavouriteButton({ country, showLabel = false }: FavouriteButtonProps) {
  const colors = useTheme();
  const dispatch = useAppDispatch();
  const selected = useAppSelector((state) => selectIsFavourite(state, country.cca3));
  const disabled = useAppSelector(selectFavouritesHydration) !== 'ready';
  const label = selected ? 'Remove from Favourites' : 'Add to Favourites';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${country.name.common}`}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={() => dispatch(favouritesActions.toggleFavourite(country))}
      style={({ pressed }) => [
        styles.button,
        showLabel && styles.labelled,
        { backgroundColor: selected ? colors.accent : colors.surface,
          borderColor: selected ? colors.onAccent : colors.controlBorder },
        (pressed || disabled) && styles.dimmed,
      ]}
    >
      <Feather name="heart" size={iconSize.normal} color={selected ? colors.onAccent : colors.primary} accessible={false} />
      {showLabel && <AppText variant="label" tone={selected ? 'onAccent' : 'primary'} style={styles.label}>{label}</AppText>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: touchTarget, minHeight: touchTarget, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: spacing.sm, borderRadius: radius.round, borderWidth: 1,
  },
  labelled: { alignSelf: 'flex-start', paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  label: { flexShrink: 1 },
  dimmed: { opacity: 0.65 },
});
