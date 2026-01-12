import plugin from 'tailwindcss/plugin';

// Adds variants for styling based on a device's hover capabilities.
export default plugin(({ addVariant }) => {
  addVariant('hoverable', '@media (hover: hover)');
  addVariant('hoverless', '@media (hover: none)');
});
