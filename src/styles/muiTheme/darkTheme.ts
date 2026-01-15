import { createTheme } from '@mui/material/styles';
import muiTheme from './theme';

// Dracula theme colors
const dracula = {
  background: '#282a36',
  currentLine: '#44475a',
  foreground: '#f8f8f2',
  comment: '#6272a4',
  cyan: '#8be9fd',
  green: '#50fa7b',
  orange: '#ffb86c',
  pink: '#ff79c6',
  purple: '#bd93f9',
  red: '#ff5555',
  yellow: '#f1fa8c',
};

const darkTheme = createTheme({
  ...muiTheme,
  palette: {
    ...muiTheme.palette,
    mode: 'dark',
    primary: {
      main: dracula.purple,
      light: '#d1b2fc',
      dark: '#9a6ef6',
      contrastText: dracula.background,
    },
    secondary: {
      main: '#b0b0b0',
      light: '#d0d0d0',
      dark: '#909090',
      contrastText: dracula.background,
    },
    tertiary: {
      main: dracula.cyan,
      light: '#a3edfd',
      dark: '#73e5fd',
      contrastText: dracula.background,
    },
    error: {
      main: dracula.red,
      light: '#ff7878',
      dark: '#ff3232',
      contrastText: dracula.foreground,
    },
    warning: {
      main: dracula.orange,
      light: '#ffc689',
      dark: '#ffaa4f',
      contrastText: dracula.background,
    },
    success: {
      main: dracula.green,
      light: '#73fb9a',
      dark: '#2df95c',
      contrastText: dracula.background,
    },
    info: {
      main: dracula.cyan,
      light: '#a3edfd',
      dark: '#73e5fd',
      contrastText: dracula.background,
    },
    background: {
      default: dracula.background,
      paper: dracula.currentLine,
    },
    text: {
      primary: dracula.foreground,
      secondary: dracula.comment,
    },
    divider: dracula.comment,
    grey: {
      50: '#f8f8f2',
      100: '#e8e8e0',
      200: '#d0d0c0',
      300: '#b8b8a0',
      400: '#a0a080',
      500: '#888870',
      600: '#707060',
      700: '#585850',
      800: '#404040',
      900: '#282a36',
    },
  },
  components: {
    ...muiTheme.components,
    MuiLink: {
      styleOverrides: {
        root: {
          color: dracula.foreground,
          textDecoration: 'none',
          '&:hover': {
            color: dracula.foreground,
            textDecoration: 'none',
            opacity: 0.8,
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: dracula.currentLine,
          color: dracula.foreground,
          border: `1px solid ${dracula.comment}`,
        },
        arrow: {
          color: dracula.currentLine,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: dracula.currentLine,
          color: dracula.foreground,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: dracula.background,
        },
      },
    },
  },
});

export default darkTheme;
