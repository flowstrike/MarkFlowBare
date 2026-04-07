import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { DarkColors, LightColors } from '../theme/colors';
import { loadTheme, saveTheme } from '../utils/storage';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState(null); 

  useEffect(() => {
    loadTheme().then((stored) => {
      if (stored === 'dark' || stored === 'light') setThemeMode(stored);
    });
  }, []);

  const effectiveTheme = themeMode ?? systemScheme ?? 'dark';
  const colors = effectiveTheme === 'dark' ? DarkColors : LightColors;

  const toggleTheme = () => {
    const next = effectiveTheme === 'dark' ? 'light' : 'dark';
    setThemeMode(next);
    saveTheme(next);
  };

  return (
    <ThemeContext.Provider value={{ colors, theme: effectiveTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
