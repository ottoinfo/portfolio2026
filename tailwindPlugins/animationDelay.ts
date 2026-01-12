import plugin from 'tailwindcss/plugin';

export default plugin(({ addUtilities }) => {
  const values = [1000];
  const utilities = values.reduce(
    (obj, val) => ({
      ...obj,
      [`.animation-delay-${val}`]: {
        'animation-delay': `${val}ms`,
      },
    }),
    {},
  );

  addUtilities(utilities);
});
