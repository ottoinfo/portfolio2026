import plugin from 'tailwindcss/plugin';

export default plugin(({ addVariant }) => {
  addVariant('child', '& > *');
  addVariant('child-hover', '& > *:hover');
});
