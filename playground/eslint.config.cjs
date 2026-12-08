const jsxA11y = require('eslint-plugin-jsx-a11y-x').default;
const styledA11y = require('eslint-plugin-styled-components-a11y');

module.exports = [
  { files: ['**/*.{js,jsx}'] },
  jsxA11y.configs.recommended,
  styledA11y.configs.recommended,
  {
    settings: {
      'jsx-a11y-x': {
        components: { ImgComponent: 'img' },
      },
    },
  },
];
