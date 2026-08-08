import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { applyGlobalSettings } from './userSettings';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => localStorage.getItem('signal-dark') === '1');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('signal-dark', dark ? '1' : '0');
    applyGlobalSettings();
  }, [dark]);

  const toggleDark = useCallback(() => {
    document.documentElement.classList.add('theme-switching');
    setTimeout(() => document.documentElement.classList.remove('theme-switching'), 350);
    setDark((d) => !d);
  }, []);

  return <ThemeContext.Provider value={{ dark, toggleDark }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
