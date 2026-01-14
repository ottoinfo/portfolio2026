"use client"

import { ThemeProvider, CssBaseline } from '@mui/material'
import { ReactNode, createContext, useContext, useState, useMemo } from 'react'
import darkTheme from './darkTheme';
import horribleTheme from './horribleTheme';
import lightTheme from './lightTheme';
import minimalLightTheme from './minimalLightTheme';

type ThemeMode = 'light' | 'dark' | 'horrible' | 'minimal';

interface ThemeContextType {
  mode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useThemeMode() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useThemeMode must be used within AppThemeProvider');
  }
  return context;
}

export default function AppThemeProvider({
  children,
}: {
  children: ReactNode
}) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    // Initialize from localStorage if available (client-side only)
    if (typeof window !== 'undefined') {
      const savedMode = localStorage.getItem('themeMode') as ThemeMode | null;
      if (savedMode === 'light' || savedMode === 'dark' || savedMode === 'horrible' || savedMode === 'minimal' || savedMode === 'lightTheme') {
        return savedMode;
      }
    }
    return 'light';
  });

  const theme = useMemo(() => {
    if (mode === 'dark') return darkTheme;
    if (mode === 'horrible') return horribleTheme;
    if (mode === 'minimal') return minimalLightTheme;
    return lightTheme;
  }, [mode]);

  const setThemeMode = (newMode: ThemeMode) => {
    setMode(newMode);
    localStorage.setItem('themeMode', newMode);
  };

  return (
    <ThemeContext.Provider value={{ mode, setThemeMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  )
}
