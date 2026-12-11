import { StyleSheet, View } from 'react-native';
import { AppButton } from '../../../components/AppButton';
import { EmptyState } from '../../../components/EmptyState';
import { spacing } from '../../../theme/tokens';

export function SearchEmptyState({ onClearFilters }: { onClearFilters: () => void }) {
  return (
    <View style={styles.content}>
      <EmptyState icon="search" title="No countries found" message="Try another country name, capital or region." />
      <AppButton label="Clear Filters" variant="secondary" onPress={onClearFilters} />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { alignItems: 'center', paddingBottom: spacing.lg },
});
