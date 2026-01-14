import { createTheme } from '@mui/material/styles';
import muiTheme from './theme';

// Minimal black and white theme - uses only black, white, and shades of grey
const minimal = {
  black: '#000000',
  white: '#FFFFFF',
  grey50: '#FAFAFA',
  grey100: '#F5F5F5',
  grey200: '#EEEEEE',
  grey300: '#E0E0E0',
  grey400: '#BDBDBD',
  grey500: '#9E9E9E',
  grey600: '#757575',
  grey700: '#616161',
  grey800: '#424242',
  grey900: '#212121',
};

const minimalLightTheme = createTheme({
  ...muiTheme,
  palette: {
    ...muiTheme.palette,
    mode: 'light',
    primary: {
      main: minimal.black,
      light: minimal.grey700,
      dark: minimal.black,
      contrastText: minimal.white,
    },
    secondary: {
      main: minimal.grey600,
      light: minimal.grey400,
      dark: minimal.grey800,
      contrastText: minimal.white,
    },
    tertiary: {
      main: minimal.grey700,
      light: minimal.grey500,
      dark: minimal.grey900,
      contrastText: minimal.white,
    },
    error: {
      main: minimal.black,
      light: minimal.grey600,
      dark: minimal.black,
      contrastText: minimal.white,
    },
    warning: {
      main: minimal.grey800,
      light: minimal.grey600,
      dark: minimal.black,
      contrastText: minimal.white,
    },
    success: {
      main: minimal.grey700,
      light: minimal.grey500,
      dark: minimal.grey900,
      contrastText: minimal.white,
    },
    info: {
      main: minimal.grey700,
      light: minimal.grey500,
      dark: minimal.grey900,
      contrastText: minimal.white,
    },
    background: {
      default: minimal.white,
      paper: minimal.grey50,
    },
    text: {
      primary: minimal.black,
      secondary: minimal.grey700,
    },
    divider: minimal.grey300,
    grey: {
      50: minimal.grey50,
      100: minimal.grey100,
      200: minimal.grey200,
      300: minimal.grey300,
      400: minimal.grey400,
      500: minimal.grey500,
      600: minimal.grey600,
      700: minimal.grey700,
      800: minimal.grey800,
      900: minimal.grey900,
    },
  },
  components: {
    ...muiTheme.components,
    MuiButton: {
      styleOverrides: {
        ...muiTheme.components?.MuiButton?.styleOverrides,
        containedPrimary: {
          backgroundColor: minimal.black,
          color: minimal.white,
          '&:hover': {
            backgroundColor: minimal.grey800,
          },
          '&:focus': {
            backgroundColor: minimal.grey800,
          },
          '&:active': {
            backgroundColor: minimal.black,
          },
        },
        containedSecondary: {
          backgroundColor: minimal.grey600,
          color: minimal.white,
          '&:hover': {
            backgroundColor: minimal.grey700,
          },
        },
        textPrimary: {
          color: minimal.black,
          '&:hover': {
            backgroundColor: minimal.grey100,
            color: minimal.black,
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: minimal.black,
          color: minimal.white,
        },
        arrow: {
          color: minimal.black,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: minimal.grey50,
          color: minimal.black,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: minimal.white,
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: minimal.black,
          '&:hover': {
            color: minimal.grey700,
          },
        },
      },
    },
  },
});

export default minimalLightTheme;
