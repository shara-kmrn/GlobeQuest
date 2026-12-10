import { StyleSheet } from 'react-native';
import { EmptyState } from '../../../components/EmptyState';
import { ScreenContainer } from '../../../components/ScreenContainer';

export function FavouritesScreen() {
  return (
    <ScreenContainer scroll edges={['top', 'left', 'right']} contentStyle={styles.center}>
      <EmptyState icon="heart" title="No favourites yet"
        message="You’ll be able to save destinations here in a later phase." />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({ center: { justifyContent: 'center' } });
