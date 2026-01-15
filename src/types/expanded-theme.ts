import { type PaletteColorOptions } from "@mui/material/styles";
import "@mui/material/styles";
import "@mui/material/Typography";

// This expands the theme options for MUI.
// https://mui.com/material-ui/customization/theming/#typescript
// https://mui.com/material-ui/customization/typography/#adding-amp-disabling-variants
declare module "@mui/material/styles" {
  interface Palette {
    black?: PaletteColorOptions;
    destructive?: PaletteColorOptions;
    tertiary?: PaletteColorOptions;
  }
  interface PaletteOptions {
    black?: PaletteColorOptions;
    destructive?: PaletteColorOptions;
    tertiary?: PaletteColorOptions;
  }
  interface TypographyVariants {
    caption1?: React.CSSProperties;
    caption2?: React.CSSProperties;
  }
  interface TypographyVariantsOptions {
    caption1?: React.CSSProperties;
    caption2?: React.CSSProperties;
  }
}

// Update the Typography's variant prop options
declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    caption1: true;
    caption2: true;
  }
}

// Extend color prop on components
declare module "@mui/material/Button" {
  export interface ButtonPropsColorOverrides {
    black: true;
    destructive: true;
    tertiary: true;
  }
}

declare module "@mui/material/IconButton" {
  export interface IconButtonPropsColorOverrides {
    black: true;
    destructive: true;
    tertiary: true;
  }
}
