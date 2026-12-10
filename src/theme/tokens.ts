import { Platform, type TextStyle, type ViewStyle } from 'react-native';

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, hero: 40 };
export const radius = { input: 12, card: 24, round: 999 };
export const touchTarget = Platform.select({ ios: 44, default: 48 });
export const iconSize = { small: 18, normal: 22, large: 32 };

export const typography = {
  display: { fontSize: 36, fontWeight: '700' },
  title: { fontSize: 24, fontWeight: '700' },
  body: { fontSize: 16, fontWeight: '400' },
  label: { fontSize: 16, fontWeight: '600' },
  caption: { fontSize: 14, fontWeight: '500' },
} satisfies Record<string, TextStyle>;

export const shadows = {
  card: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
} satisfies Record<string, ViewStyle>;

const light = {
  primary: '#087F73',
  secondary: '#102D35',
  background: '#F3F8F7',
  surface: '#FFFFFF',
  accent: '#F4B860',
  text: '#102D35',
  muted: '#64748B',
  border: '#DDE7E5',
  controlBorder: '#798E89',
  error: '#DC2626',
  success: '#16A34A',
  successText: '#166534',
  onPrimary: '#FFFFFF',
  onSecondary: '#FFFFFF',
  onAccent: '#102D35',
  shadow: '#102D35',
};

export type ThemeColors = typeof light;

const dark: ThemeColors = {
  primary: '#61D8C5',
  secondary: '#15373C',
  background: '#0C1C21',
  surface: '#142A30',
  accent: '#F4B860',
  text: '#EDF7F5',
  muted: '#ACBFCA',
  border: '#345059',
  controlBorder: '#69878C',
  error: '#FF9696',
  success: '#65DA91',
  successText: '#83E7AA',
  onPrimary: '#092924',
  onSecondary: '#EDF7F5',
  onAccent: '#102D35',
  shadow: '#000000',
};

export const themes = { light, dark };
export type ThemeMode = keyof typeof themes;
