import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { useTheme } from '../../../theme/ThemeProvider';
import { radius, spacing, touchTarget } from '../../../theme/tokens';
import { countryRegions, type RegionFilter } from '../searchTypes';

interface RegionFilterChipsProps {
  options: readonly RegionFilter[];
  selected: RegionFilter;
  onSelect: (region: RegionFilter) => void;
}

export function RegionFilterChips({ options, selected, onSelect }: RegionFilterChipsProps) {
  const colors = useTheme();
  const visible = (['All', ...countryRegions] as const).filter((region) => options.includes(region) || region === selected);

  return (
    <View style={styles.filter}>
      <AppText variant="label">Region</AppText>
      <View style={styles.chips}>
        {visible.map((region) => {
          const active = region === selected;
          return (
            <Pressable
              key={region}
              accessibilityRole="button"
              accessibilityLabel={region === 'All' ? 'All regions' : region}
              accessibilityState={{ selected: active }}
              onPress={() => onSelect(region)}
              style={({ pressed }) => [
                styles.chip,
                { backgroundColor: active ? colors.primary : colors.surface,
                  borderColor: active ? colors.primary : colors.controlBorder },
                pressed && styles.pressed,
              ]}
            >
              <AppText variant="label" tone={active ? 'onPrimary' : 'text'}>{region}</AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  filter: { gap: spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    minWidth: touchTarget, minHeight: touchTarget, alignItems: 'center', justifyContent: 'center',
    borderRadius: radius.round, borderWidth: 1, paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
  },
  pressed: { opacity: 0.75 },
});
