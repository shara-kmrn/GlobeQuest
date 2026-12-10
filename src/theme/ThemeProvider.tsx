import { createContext, useContext, type PropsWithChildren } from 'react';
import { themes, type ThemeColors, type ThemeMode } from './tokens';

const ThemeContext = createContext<ThemeColors>(themes.light);
interface ThemeModeValue {
  mode: ThemeMode;
  toggleMode?: () => void;
}

const ThemeModeContext = createContext<ThemeModeValue>({ mode: 'light' });

export function ThemeProvider({ mode, toggleMode, children }: PropsWithChildren<ThemeModeValue>) {
  return (
    <ThemeModeContext.Provider value={{ mode, toggleMode }}>
      <ThemeContext.Provider value={themes[mode]}>{children}</ThemeContext.Provider>
    </ThemeModeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export function useThemeMode() {
  return useContext(ThemeModeContext);
}
