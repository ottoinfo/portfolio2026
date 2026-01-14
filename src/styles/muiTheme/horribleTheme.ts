import { createTheme } from '@mui/material/styles';
import muiTheme from './theme';

// "Horrible" theme - intentionally bad/ugly colors for fun
const horrible = {
  background: '#FF00FF', // Bright magenta
  paper: '#00FFFF', // Cyan
  foreground: '#FFFF00', // Yellow
  secondary: '#FF1493', // Deep pink
  accent1: '#00FF00', // Lime green
  accent2: '#FF4500', // Orange red
  accent3: '#8B00FF', // Violet
};

const horribleTheme = createTheme({
  ...muiTheme,
  palette: {
    ...muiTheme.palette,
    mode: 'light',
    primary: {
      main: horrible.accent3,
      light: '#B855FF',
      dark: '#6A00CC',
      contrastText: horrible.foreground,
    },
    secondary: {
      main: horrible.secondary,
      light: '#FF5FB3',
      dark: '#CC1073',
      contrastText: horrible.foreground,
    },
    tertiary: {
      main: horrible.accent1,
      light: '#33FF33',
      dark: '#00CC00',
      contrastText: horrible.background,
    },
    error: {
      main: horrible.accent2,
      light: '#FF6B33',
      dark: '#CC3700',
      contrastText: horrible.foreground,
    },
    warning: {
      main: horrible.foreground,
      light: '#FFFF33',
      dark: '#CCCC00',
      contrastText: horrible.background,
    },
    success: {
      main: horrible.accent1,
      light: '#33FF33',
      dark: '#00CC00',
      contrastText: horrible.background,
    },
    info: {
      main: horrible.paper,
      light: '#33FFFF',
      dark: '#00CCCC',
      contrastText: horrible.background,
    },
    background: {
      default: horrible.background,
      paper: horrible.paper,
    },
    text: {
      primary: horrible.foreground,
      secondary: horrible.accent2,
    },
    divider: horrible.accent1,
    grey: {
      50: '#FFCCFF',
      100: '#FF99FF',
      200: '#FF66FF',
      300: '#FF33FF',
      400: '#FF00FF',
      500: '#CC00CC',
      600: '#990099',
      700: '#660066',
      800: '#330033',
      900: '#000000',
    },
  },
  components: {
    ...muiTheme.components,
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: horrible.paper,
          color: horrible.background,
          border: `2px solid ${horrible.foreground}`,
        },
        arrow: {
          color: horrible.paper,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: horrible.paper,
          color: horrible.foreground,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: horrible.background,
        },
      },
    },
  },
});

export default horribleTheme;
