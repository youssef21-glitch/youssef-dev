import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { storage } from '../storage/localStorage';

interface ThemeContextType {
  theme: 'dark' | 'light' | 'auto';
  resolved: 'dark' | 'light';
  setTheme: (t: 'dark' | 'light' | 'auto') => void;
  primaryColor: string;
  secondaryColor: string;
  setColors: (primary: string, secondary: string) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'dark',
  resolved: 'dark',
  setTheme: () => {},
  primaryColor: '#6366f1',
  secondaryColor: '#8b5cf6',
  setColors: () => {},
});

function generateColorShades(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return {
    50: `rgb(${Math.min(255, r + 200)}, ${Math.min(255, g + 200)}, ${Math.min(255, b + 200)})`,
    100: `rgb(${Math.min(255, r + 170)}, ${Math.min(255, g + 170)}, ${Math.min(255, b + 170)})`,
    200: `rgb(${Math.min(255, r + 130)}, ${Math.min(255, g + 130)}, ${Math.min(255, b + 130)})`,
    300: `rgb(${Math.min(255, r + 80)}, ${Math.min(255, g + 80)}, ${Math.min(255, b + 80)})`,
    400: `rgb(${Math.min(255, r + 40)}, ${Math.min(255, g + 40)}, ${Math.min(255, b + 40)})`,
    500: hex,
    600: `rgb(${Math.max(0, r - 30)}, ${Math.max(0, g - 30)}, ${Math.max(0, b - 30)})`,
    700: `rgb(${Math.max(0, r - 60)}, ${Math.max(0, g - 60)}, ${Math.max(0, b - 60)})`,
    800: `rgb(${Math.max(0, r - 90)}, ${Math.max(0, g - 90)}, ${Math.max(0, b - 90)})`,
    900: `rgb(${Math.max(0, r - 120)}, ${Math.max(0, g - 120)}, ${Math.max(0, b - 120)})`,
  };
}

function applyColors(primary: string, secondary: string) {
  const root = document.documentElement;
  const pShades = generateColorShades(primary);
  const sShades = generateColorShades(secondary);
  Object.entries(pShades).forEach(([k, v]) => root.style.setProperty(`--primary-${k}`, v));
  Object.entries(sShades).forEach(([k, v]) => root.style.setProperty(`--secondary-${k}`, v));
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const settings = storage.getSettings();
  const [theme, setThemeState] = useState<'dark' | 'light' | 'auto'>(settings.theme);
  const [resolved, setResolved] = useState<'dark' | 'light'>('dark');
  const [primaryColor, setPrimaryColor] = useState(settings.primaryColor);
  const [secondaryColor, setSecondaryColor] = useState(settings.secondaryColor);

  const resolveTheme = useCallback((t: 'dark' | 'light' | 'auto') => {
    if (t === 'auto') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return t;
  }, []);

  useEffect(() => {
    const r = resolveTheme(theme);
    setResolved(r);
    document.documentElement.classList.toggle('dark', r === 'dark');
    document.documentElement.classList.toggle('light', r === 'light');
  }, [theme, resolveTheme]);

  useEffect(() => {
    applyColors(primaryColor, secondaryColor);
  }, [primaryColor, secondaryColor]);

  const setTheme = (t: 'dark' | 'light' | 'auto') => {
    setThemeState(t);
    const s = storage.getSettings();
    s.theme = t;
    storage.setSettings(s);
  };

  const setColors = (p: string, s: string) => {
    setPrimaryColor(p);
    setSecondaryColor(s);
  };

  return (
    <ThemeContext.Provider value={{ theme, resolved, setTheme, primaryColor, secondaryColor, setColors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
