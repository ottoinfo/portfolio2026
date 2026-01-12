import plugin from 'tailwindcss/plugin';

// Adds utility for hiding scrollbars on scrollable elements
export default plugin(({ addUtilities }) => {
  addUtilities({
    '.hide-scrollbar': {
      '-ms-overflow-style': 'none',
      'scrollbar-width': 'none',
      '&::-webkit-scrollbar': {
        display: 'none',
      },
    },
  });
});
