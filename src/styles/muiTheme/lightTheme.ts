import { createTheme } from "@mui/material/styles";
import muiTheme from "./theme";

// light theme colors inspired by timeline image
const light = {
  background: "#ffffff",
  paper: "#f5f5f5",
  foreground: "#1a1a1a",
  textSecondary: "#666666",
  divider: "#e0e0e0",
  // Colors from the timeline image
  orange: "#ff8c42", // 2012 - orange
  redOrange: "#ff6b42", // 2013 - red-orange
  maroon: "#8b2c47", // 2014 - dark red/maroon
  green: "#4caf50", // 2015 - green
  blue: "#2196f3", // 2016 - blue
  teal: "#00acc1", // 2017 - teal/light blue
};

const lightTheme = createTheme({
  ...muiTheme,
  palette: {
    ...muiTheme.palette,
    mode: "light",
    primary: {
      main: light.blue,
      light: "#64b5f6",
      dark: "#1976d2",
      contrastText: "#ffffff",
    },
    secondary: {
      main: light.orange,
      light: "#ffb366",
      dark: "#ff6f1e",
      contrastText: "#ffffff",
    },
    tertiary: {
      main: light.teal,
      light: "#4dd0e1",
      dark: "#0097a7",
      contrastText: "#ffffff",
    },
    error: {
      main: light.maroon,
      light: "#a0455f",
      dark: "#6d1f33",
      contrastText: "#ffffff",
    },
    warning: {
      main: light.redOrange,
      light: "#ff8a65",
      dark: "#e64a19",
      contrastText: "#ffffff",
    },
    success: {
      main: light.green,
      light: "#81c784",
      dark: "#388e3c",
      contrastText: "#ffffff",
    },
    info: {
      main: light.teal,
      light: "#4dd0e1",
      dark: "#0097a7",
      contrastText: "#ffffff",
    },
    background: {
      default: light.background,
      paper: light.paper,
    },
    text: {
      primary: light.foreground,
      secondary: light.textSecondary,
    },
    divider: light.divider,
    grey: {
      50: "#fafafa",
      100: "#f5f5f5",
      200: "#eeeeee",
      300: "#e0e0e0",
      400: "#bdbdbd",
      500: "#9e9e9e",
      600: "#757575",
      700: "#616161",
      800: "#424242",
      900: "#212121",
    },
  },
  components: {
    ...muiTheme.components,
    MuiLink: {
      styleOverrides: {
        root: {
          color: light.orange,
          textDecoration: "none",
          "&:hover": {
            color: light.redOrange,
            textDecoration: "none",
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: light.foreground,
          color: light.background,
          border: `1px solid ${light.divider}`,
        },
        arrow: {
          color: light.foreground,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: light.paper,
          color: light.foreground,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: light.background,
        },
      },
    },
  },
});

export default lightTheme;
