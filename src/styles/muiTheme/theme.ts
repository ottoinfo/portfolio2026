import { formControlLabelClasses } from "@mui/material/FormControlLabel";
import { outlinedInputClasses } from "@mui/material/OutlinedInput";
import { createTheme } from "@mui/material/styles";
import { typographyClasses } from "@mui/material/Typography";
import colors from "./colors";
import screens from "./screens";
import typography from "./typography";

const { fontWeight, variants } = typography;

const requiredAfter = {
  content: '""',
  width: "6px",
  height: "6px",
  background: colors.red[300],
  display: "inline-block",
  marginBottom: "2px",
  marginLeft: "6px",
  borderRadius: "50%",
};

// To add more color groups to the palette, you'll need to update the type
// definition in @/types/expanded-theme.ts
const palette = {
  black: {
    main: colors.black,
    contrastText: colors.white,
  },
  primary: {
    main: colors.purple[600],
    light: colors.purple[500],
    dark: colors.purple[800],
    contrastText: colors.white,
  },
  secondary: {
    main: colors.purple[200],
    light: colors.purple[100],
    dark: colors.purple[400],
    contrastText: colors.purple[800],
  },
  tertiary: {
    main: colors.teal[300],
    light: colors.teal[200],
    dark: colors.teal[400],
    contrastText: colors.white,
  },
  destructive: {
    main: colors.red[600],
    light: colors.red[400],
    dark: colors.red[700],
    contrastText: colors.white,
  },
  error: {
    main: colors.red[300],
    light: colors.red[100],
    dark: colors.red[600],
    contrastText: colors.white,
  },
  success: {
    main: colors.green[200],
    light: colors.green[100],
    contrastText: colors.black,
  },
  warning: {
    main: colors.orange[400],
    light: colors.orange[200],
    dark: colors.orange[500],
    contrastText: colors.black,
  },
  grey: colors.grey,
};

const subTheme = createTheme({
  breakpoints: { values: screens },
  // To add more color groups to the palette, you'll need to update the type
  // definition in @/types/expanded-theme.ts
  palette,
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: "inherit", // Allows MUI to inherit the Poppins font from the body
    fontWeightRegular: fontWeight.normal,
    fontWeightMedium: fontWeight.medium,
    fontWeightBold: fontWeight.semibold,
    h1: variants.h1,
    h2: variants.h2,
    h3: variants.h3,
    h4: variants.h4,
    h5: variants.h5,
    subtitle1: variants.subtitle1,
    body1: variants.body1,
    body2: variants.body2,
    caption1: variants.caption1,
    caption2: variants.caption2,
  },
});

const muiTheme = createTheme(subTheme, {
  components: {
    MuiAlert: {
      styleOverrides: {
        root: {
          color: colors.black,
          borderWidth: 1,
          padding: 12,
          alignItems: "center",
        },
        action: {
          paddingTop: 0,
          marginRight: 0,
          ".MuiIconButton-root": {
            padding: 0,
            svg: {
              height: 24,
              width: 24,
            },
          },
        },
        message: {
          ...variants.body3,
          padding: 0,
          "& a": variants.body3,
        },
        filledWarning: {
          backgroundColor: colors.orange[100],
          borderColor: colors.orange[200],
        },
        standardSuccess: {
          backgroundColor: colors.green[100],
          borderColor: colors.green[200],
        },
        standardError: {
          backgroundColor: colors.red[100],
          borderColor: colors.red[300],
        },
        standardWarning: {
          backgroundColor: colors.orange[100],
          borderColor: colors.orange[200],
        },
      },
    },
    MuiAutocomplete: {
      styleOverrides: {
        hasPopupIcon: {
          ".MuiOutlinedInput-root.MuiInputBase-sizeSmall": {
            paddingRight: "30px !important",
          },
        },
        inputRoot: {
          padding: "5px",
        },
        input: {
          padding: "5px",
        },
        listbox: {
          padding: 0,
          "& .MuiAutocomplete-option": {
            padding: "12px 10px",
          },
        },
        option: {
          "& .MuiCheckbox-root": {
            margin: "-9px 0 -9px -4px",
          },
          "&.Mui-focused": {
            backgroundColor: colors.grey[100],
          },
        },
      },
    },
    MuiBox: {
      styleOverrides: {
        root: {
          padding: "12px",
          [subTheme.breakpoints.down("md")]: {
            margin: "8px 0",
            minWidth: "calc(100% - 16px)",
          },
        },
      },
    },
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true,
      },
    },
    MuiButton: {
      styleOverrides: {
        containedError: {
          "&:hover": {
            backgroundColor: palette.error.light,
          },
        },
        root: {
          borderRadius: "8px",
          fontSize: variants.body1.fontSize,
          fontWeight: fontWeight.medium,
          lineHeight: 1.5,
          letterSpacing: "0.15px",
          textTransform: "capitalize",
          [subTheme.breakpoints.down("sm")]: {
            minWidth: "auto",
          },
          "&.Mui-disabled": {
            cursor: "not-allowed",
            pointerEvents: "auto",
            backgroundColor: palette.grey[200],
            color: colors.grey[700],
          },
          "&:hover&.Mui-disabled": {
            color: colors.grey[700],
          },
          path: {
            fill: "currentColor !important",
          },
        },
        contained: {
          boxShadow: "none",
          "& > *": {
            fontWeight: fontWeight.medium,
          },
          "&.Mui-disabled": {
            color: colors.grey[600],
            backgroundColor: colors.grey[200],
          },
          "&:hover": {
            boxShadow: "none",
          },
          "&.Mui-disabled:hover": {
            backgroundColor: colors.grey[200],
          },
        },
        containedPrimary: {
          backgroundColor: palette.primary.main,
          color: palette.primary.contrastText,
          "& path": {
            fill: palette.primary.contrastText,
          },
          "&:hover": {
            backgroundColor: palette.primary.light,
          },
          "&:focus": {
            backgroundColor: palette.primary.light,
          },
          "&:active": {
            backgroundColor: palette.primary.dark,
          },
        },
        containedSecondary: {
          backgroundColor: palette.secondary.main,
          color: palette.secondary.contrastText,
          "& path": {
            fill: palette.secondary.contrastText,
          },
          "&:hover": {
            backgroundColor: palette.secondary.light,
          },
          "&:focus": {
            backgroundColor: palette.secondary.light,
          },
          "&:active": {
            backgroundColor: palette.secondary.dark,
          },
        },
        sizeSmall: {
          padding: "8px 16px",
        },
        sizeMedium: {
          padding: "12px 24px",
        },
        sizeLarge: {
          padding: "14px 32px",
        },
        textSizeSmall: {
          padding: "10px 16px",
        },
        textSizeMedium: {
          padding: "12px 24px",
        },
        textSizeLarge: {
          padding: "14px 32px",
        },
        text: {
          padding: "18px 12px",
          "&:disabled": {
            color: colors.grey[600],
            backgroundColor: "transparent",
            "& path": {
              fill: colors.grey[600],
            },
          },
          "&.Mui-disabled:hover": {
            backgroundColor: "transparent",
          },
        },
        textPrimary: {
          color: palette.tertiary.main,
          "& path": {
            fill: palette.tertiary.main,
          },
          "&:hover": {
            backgroundColor: "transparent",
            color: palette.tertiary.light,
            "& path": {
              fill: palette.tertiary.light,
            },
          },
          "&:focus": {
            color: palette.tertiary.light,
            "& path": {
              fill: palette.tertiary.light,
            },
          },
          "&:active": {
            color: palette.tertiary.dark,
            "& path": {
              fill: palette.tertiary.dark,
            },
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          "&.Mui-checked": {
            color: colors.teal[300],
          },
          "&.Mui-disabled": {
            color: colors.grey[200],
          },
        },
        colorError: {
          color: colors.red[300],
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          [subTheme.breakpoints.down("sm")]: {
            margin: "8px",
            maxHeight: "calc(100% - 16px)",
          },
        },
      },
    },
    MuiDialogActions: {
      defaultProps: {
        disableSpacing: true,
      },
      styleOverrides: {
        root: {
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "flex-start",
          flexDirection: "column",
          padding: "24px",

          [subTheme.breakpoints.up("sm")]: {
            /**
             * When there is a submit and cancel button, they are intended
             * to be rendered in this order:
             * <Submit />
             * <Cancel />
             *
             * This results in them being rendered as full size for mobile,
             * with the submit first.
             *
             * | [      Submit     ] |
             * | [      Cancel     ] |
             *
             * On sm size screens (and up), the "flex-direction: row-reverse"
             * style will have them render like so:
             * |            [ Cancel ] [ Submit ] |
             */
            flexDirection: "row-reverse",
            padding: "16px",
          },

          "& .MuiButton-root": {
            lineHeight: 1.5,
            fontSize: "1rem",
            width: "100%",

            [subTheme.breakpoints.up("sm")]: {
              width: "auto",
            },
          },
        },
        spacing: {
          marginLeft: "8px",
          [subTheme.breakpoints.down("sm")]: {
            marginLeft: "0",
          },
        },
      },
    },
    MuiDialogContent: {
      defaultProps: {
        dividers: true,
      },
      styleOverrides: {
        root: {
          padding: "24px",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          "::WebkitScrollbar": "none",
        },
        dividers: {
          padding: "24px",
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          ...variants.h3,
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          flexShrink: 1,
          padding: "16px",
          [subTheme.breakpoints.up("sm")]: {
            ...variants.h2,
            padding: "24px",
          },
          [`&.${typographyClasses.h5}`]: {
            ...variants.h5,
          },
        },
      },
    },
    MuiFormControlLabel: {
      styleOverrides: {
        root: {
          [`&.Mui-required .${formControlLabelClasses.asterisk}`]: {
            display: "none",
          },
          "&.Mui-required::after": requiredAfter,
          "&.Mui-error": {
            color: colors.red[300],
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          "&.Mui-focusVisible": {
            outline: `1px solid ${colors.teal[300]}`,
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          transform: "translate(14px, 12px) scale(1)",
          "&.Mui-focused": {
            color: colors.teal[300],
          },
          "&.Mui-required span": {
            display: "none",
          },
          "&.Mui-required::after": requiredAfter,
        },
        shrink: {
          transform: "translate(14px, -9px) scale(0.75)",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          background: colors.white,
          [`&.Mui-focused .${outlinedInputClasses.notchedOutline}`]: {
            borderColor: colors.teal[300],
          },
          [`&.MuiInputBase-colorSuccess .${outlinedInputClasses.notchedOutline}`]:
            {
              borderColor: colors.green[400],
            },
        },
        input: {
          padding: "12.5px 12px",

          "&.Mui-disabled": {
            cursor: "not-allowed !important",
          },
        },
        inputMultiline: {
          padding: 0,
        },
      },
    },
    MuiLink: {
      defaultProps: {
        underline: "none",
      },
      styleOverrides: {
        root: {
          ...variants.body1,
          color: palette.tertiary.main,
          cursor: "pointer",
          textTransform: "initial",
          "&:hover": { color: palette.tertiary.light },
          "&:focus": { color: palette.tertiary.light },
          "&:active": { color: palette.tertiary.dark },
          "&:disabled": { color: palette.grey[500] },
          [`&.${typographyClasses.h3}`]: {
            ...variants.h3,
          },
        },
      },
    },
    MuiTooltip: {
      defaultProps: {
        arrow: true,
        placement: "top",
      },
      styleOverrides: {
        tooltip: {
          backgroundColor: colors.black,
          borderRadius: "4px",
          fontSize: "12px",
          "&.MuiTooltip-light": {
            backgroundColor: colors.white,
            boxShadow: `0 4px 12px 0 rgba(0, 0, 0, 0.25)`,
            color: colors.black,
          },
        },
        arrow: {
          color: colors.black,
          ".MuiTooltip-light &": {
            color: colors.white,
          },
        },
        tooltipPlacementBottom: {
          margin: "6px 0",
        },
      },
    },
  },
});

export default muiTheme;
