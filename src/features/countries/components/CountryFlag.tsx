import { useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '../../../theme/ThemeProvider';
import type { CountryFlags } from '../countryTypes';

interface CountryFlagProps {
  flags?: CountryFlags;
  label?: string;
  iconSize: number;
  style: StyleProp<ViewStyle>;
}

export function CountryFlag({ flags, label, iconSize, style }: CountryFlagProps) {
  const colors = useTheme();
  const [loadedUri, setLoadedUri] = useState<string>();
  const [failedUri, setFailedUri] = useState<string>();
  const uri = flags?.png;
  const showImage = uri && failedUri !== uri;

  return (
    <View
      accessible={!!label}
      accessibilityRole={label ? 'image' : undefined}
      accessibilityLabel={label && (showImage ? flags?.alt ?? label : `${label} unavailable`)}
      style={[styles.frame, { backgroundColor: colors.background, borderColor: colors.border }, style]}
    >
      {(!showImage || loadedUri !== uri) && (
        <Feather name="flag" size={iconSize} color={colors.primary} accessible={false} />
      )}
      {!!showImage && (
        <Image
          key={uri}
          source={{ uri }}
          accessible={false}
          resizeMode="contain"
          style={[StyleSheet.absoluteFill, styles.image]}
          onLoad={() => setLoadedUri(uri)}
          onError={() => setFailedUri(uri)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderWidth: 1 },
  image: { width: '100%', height: '100%' },
});
