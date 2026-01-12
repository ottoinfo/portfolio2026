const pxToRem = (px: number) => `${px / 16}rem`;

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
      fontSize: pxToRem(48),
      fontWeight: fontWeight.bold,
      letterSpacing: 0,
    },
    h2: {
      fontSize: pxToRem(32),
      fontWeight: fontWeight.medium,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    h3: {
      fontSize: pxToRem(24),
      fontWeight: fontWeight.semibold,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    h4: {
      fontSize: pxToRem(16),
      fontWeight: fontWeight.medium,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    h5: {
      fontFeatureSettings: "'liga' off, 'clig' off",
      fontSize: pxToRem(24),
      fontWeight: fontWeight.normal,
      lineHeight: 1.3334,
      letterSpacing: 0,
    },
    body1: {
      fontSize: pxToRem(16),
      fontWeight: fontWeight.normal,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    body2: {
      fontSize: pxToRem(16),
      fontWeight: fontWeight.semibold,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    body3: {
      fontSize: pxToRem(14),
      fontWeight: fontWeight.normal,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    body4: {
      fontSize: pxToRem(14),
      fontWeight: fontWeight.semibold,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    caption1: {
      fontSize: pxToRem(12),
      fontWeight: fontWeight.normal,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
    caption2: {
      fontSize: pxToRem(12),
      fontWeight: fontWeight.semibold,
      lineHeight: 1.5,
      letterSpacing: 0,
    },
  },
};

export default typography;
