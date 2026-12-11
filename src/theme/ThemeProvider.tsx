import { createContext, useCallback, useContext, useEffect, useMemo, useState, type PropsWithChildren } from 'react';
import { themeStorage } from './themeStorage';
import { themes, type ThemeColors, type ThemeMode } from './tokens';

interface Preference {
  mode: ThemeMode;
  hydrated: boolean;
  reading: boolean;
  pendingSave: { mode: ThemeMode } | null;
  error: 'read' | 'write' | null;
}

interface ThemeModeValue {
  mode: ThemeMode;
  hydrated: boolean;
  saving: boolean;
  error: Preference['error'];
  setTheme: (mode: ThemeMode) => void;
  toggleMode: () => void;
  retry: () => void;
}

const ThemeContext = createContext<ThemeColors>(themes.light);
const ThemeModeContext = createContext<ThemeModeValue | null>(null);

const initialPreference: Preference = {
  mode: 'light', hydrated: false, reading: true, pendingSave: null, error: null,
};

function selectTheme(current: Preference, mode: ThemeMode): Preference {
  if (!current.hydrated || current.mode === mode) return current;
  return { mode, hydrated: true, reading: false, pendingSave: { mode }, error: null };
}

export function ThemeProvider({ children }: PropsWithChildren) {
  const [preference, setPreference] = useState(initialPreference);
  const { reading, pendingSave, mode, hydrated, error } = preference;

  useEffect(() => {
    if (!reading) return;
    let active = true;
    void themeStorage.load().then(
      (storedMode) => {
        if (active) setPreference((current) => current.reading
          ? { ...current, mode: storedMode, hydrated: true, reading: false, error: null }
          : current);
      },
      () => {
        if (active) setPreference((current) => current.reading
          ? { ...current, hydrated: true, reading: false, error: 'read' }
          : current);
      },
    );
    return () => { active = false; };
  }, [reading]);

  useEffect(() => {
    if (!pendingSave) return;

    function finish(error: Preference['error']) {
      setPreference((current) => current.pendingSave === pendingSave
        ? { ...current, pendingSave: null, error }
        : current);
    }

    void themeStorage.save(pendingSave.mode).then(() => finish(null), () => finish('write'));
  }, [pendingSave]);

  const setTheme = useCallback((next: ThemeMode) => {
    setPreference((current) => selectTheme(current, next));
  }, []);

  const toggleMode = useCallback(() => {
    setPreference((current) => selectTheme(current, current.mode === 'light' ? 'dark' : 'light'));
  }, []);

  const retry = useCallback(() => {
    setPreference((current) => {
      if (current.error === 'read') return { ...current, reading: true, error: null };
      if (current.error === 'write') return { ...current, pendingSave: { mode: current.mode }, error: null };
      return current;
    });
  }, []);

  const value = useMemo(() => ({
    mode, hydrated, saving: pendingSave !== null, error, setTheme, toggleMode, retry,
  }), [mode, hydrated, pendingSave, error, setTheme, toggleMode, retry]);

  return (
    <ThemeModeContext.Provider value={value}>
      <ThemeContext.Provider value={themes[mode]}>{children}</ThemeContext.Provider>
    </ThemeModeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export function useThemeMode() {
  const theme = useContext(ThemeModeContext);
  if (!theme) throw new Error('useThemeMode requires ThemeProvider');
  return theme;
}
