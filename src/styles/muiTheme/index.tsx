"use client"

import { ThemeProvider } from '@mui/material'
import { ReactNode } from 'react'
import muiTheme from './theme';

export default function AppThemeProvider({
  children,
}: {
  children: ReactNode
}) {
  return (
    <ThemeProvider theme={muiTheme}>
      {children}
    </ThemeProvider>
  )
}
