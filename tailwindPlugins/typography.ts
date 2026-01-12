import plugin from 'tailwindcss/plugin';
import typography from '../src/styles/typography';

// Adds variants for styling based on a device's hover capabilities.
export default plugin(({ addUtilities, addBase, theme }) => {
  const typeUtilties = Object.entries(typography.variants).reduce(
    (obj, [key, value]) => ({
      ...obj,
      [`.type-${key}`]: value,
    }),
    {},
  );
  addUtilities(typeUtilties);
  // Updates base font color to Instil's version of black.
  addBase({
    html: { color: theme('colors.black') },
  });
});
