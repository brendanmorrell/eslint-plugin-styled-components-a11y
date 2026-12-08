module.exports = function parserOptionsMapper({ code, errors, options = [], settings = {} }) {
  return {
    code,
    ...(errors === undefined ? {} : { errors }),
    options,
    languageOptions: {
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    settings,
  };
};
