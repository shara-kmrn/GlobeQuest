import { createContext, useContext, type PropsWithChildren } from 'react';
import { themes, type ThemeColors, type ThemeMode } from './tokens';

const ThemeContext = createContext<ThemeColors>(themes.light);

export function ThemeProvider({ mode, children }: PropsWithChildren<{ mode: ThemeMode }>) {
  return <ThemeContext.Provider value={themes[mode]}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
