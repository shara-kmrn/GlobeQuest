import { AppTextInput } from '../../../components/AppTextInput';
import { IconButton } from '../../../components/IconButton';

interface CountrySearchBarProps {
  value: string;
  onChangeText: (value: string) => void;
  onClear: () => void;
}

export function CountrySearchBar({ value, onChangeText, onClear }: CountrySearchBarProps) {
  return (
    <AppTextInput
      label="Search countries"
      icon="search"
      placeholder="Search countries or capitals..."
      accessibilityHint="Enter a country name or capital city"
      value={value}
      onChangeText={onChangeText}
      autoCapitalize="none"
      autoCorrect={false}
      autoComplete="off"
      returnKeyType="search"
      trailingAction={value.length > 0 && (
        <IconButton icon="x" accessibilityLabel="Clear search" onPress={onClear} />
      )}
    />
  );
}
