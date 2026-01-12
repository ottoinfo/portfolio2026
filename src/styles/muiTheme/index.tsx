"use client"

import { ThemeProvider } from '@mui/material'
import { ReactNode, createContext, useContext, useState, useMemo, useEffect } from 'react'
import darkTheme from './darkTheme';
import muiTheme from './theme';

type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  mode: ThemeMode;
  toggleMode: () => void;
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
      if (savedMode === 'light' || savedMode === 'dark') {
        return savedMode;
      }
    }
    return 'light';
  });

  const theme = useMemo(() => {
    return mode === 'dark' ? darkTheme : muiTheme;
  }, [mode]);

  const toggleMode = () => {
    const newMode = mode === 'light' ? 'dark' : 'light';
    setMode(newMode);
    localStorage.setItem('themeMode', newMode);
  };

  return (
    <ThemeContext.Provider value={{ mode, toggleMode }}>
      <ThemeProvider theme={theme}>
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  )
}
