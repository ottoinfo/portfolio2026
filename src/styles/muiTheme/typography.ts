const fontWeight = {
  bold: 700,
  semibold: 600,
  medium: 500,
  normal: 400,
};

const typography = {
  fontWeight,
  variants: {
    h1: {
      fontSize: "2.5rem",
      fontWeight: fontWeight.bold,
      letterSpacing: "0.05em",
    },
    h2: {
      fontSize: "1.5rem",
      fontWeight: fontWeight.normal,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    h3: {
      fontSize: "1.5rem",
      fontWeight: fontWeight.semibold,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    h4: {
      fontSize: "1.25rem",
      fontWeight: fontWeight.medium,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    h5: {
      fontFeatureSettings: "'liga' off, 'clig' off",
      fontSize: "1rem",
      fontWeight: fontWeight.normal,
      lineHeight: 1.3334,
      letterSpacing: 0,
    },
    subtitle1: {
      fontSize: "1rem",
      fontWeight: fontWeight.normal,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    body1: {
      fontSize: "1rem",
      fontWeight: fontWeight.normal,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    body2: {
      fontSize: "0.8125rem",
      fontWeight: fontWeight.bold,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    caption1: {
      fontSize: "0.8125rem",
      fontWeight: fontWeight.normal,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    caption2: {
      fontSize: "0.8125rem",
      fontWeight: fontWeight.semibold,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
  },
};

export default typography;
