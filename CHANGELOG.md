## Unreleased

- Replace `eslint-plugin-jsx-a11y` with `eslint-plugin-jsx-a11y-x` and support ESLint `^9.15.0 || ^10.0.0`.
- Require Node.js `^20.19.0 || ^22.13.0 || >=24`.
- Remove the deprecated `accessible-emoji`, `label-has-for`, and `no-onchange` rules. Use `label-has-associated-control` for label associations.
- Remove the `.eslintrc` presets and expose the flat presets as `configs.recommended` and `configs.strict`. Keep `flatConfigs` as a deprecated alias for compatibility.

## 2.2.1 (May 6th, 2025)

- [Add types for flat config](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/commit/3550795e2bafd9a06f40dfd3e66cdf14881a2dea)

## 2.2.0 (January 7th, 2025)

- [Add support for object styles syntax](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/pull/70)

## 2.1.36 (November 17th, 2024)

- [fix parserOptions error for recommended config in eslint 9](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/pull/68)

## 2.1.35 (July 10th, 2024)

- [make compatible with eslint ^9](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/pull/66)

## 2.1.34 (June 1st, 2024)

- [fix tests](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/pull/64)

## 2.1.32 (January 27th, 2024)

- [update](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/pull/60)
  yarn lock

## 2.1.31 (July 9th, 2023)

- [add](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/pull/58)
  eslint to peer dependencies

## 2.1.3 (July 9th, 2023)

- [fixed](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/commit/1a5243062cbe95bd3423dd7e2b00411893e24053)
  the html-has-lang iframe-has-title errors could also appear in situations where we can't discern the base tag (e.g.,
  styled(CustomComponent)`` where CustomComponent is defined in a separate file).

## 2.1.1 (July 9th, 2023)

- [fixed](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/commit/b1e8fbd92a6c016f7744abea7413968255b149b2)
  bug with combined component objects (such as animated.div) which would end up causin html-has-lang and
  iframe-has-title errors to show where they shouldn't have.

## 2.1.0 (June 16th, 2023)

- [added](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/commit/9861ed1849117677cabea80a45cda5a392d6cc70)
  Adds support for checking as specified element for [Custom Components](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/pull/53).

## 2.0.1 (April 27th, 2023)

- [added](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/commit/769b31661d399141d0ab242485b7a33f3f513e1e) extends plugin:jsx-a11y to index configuration now that airbnb config is removed, fixing issue with missing
  rules from react-ally/aribnb config as mentioned [here](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/issues/52).

## 2.0.0 (April 25th, 2023)

- removed eslint conflig airbnb from the plugin so it is more directly aligned with eslint-plugin-jsx-a11y as requested
  [here](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/issues/18). Merged [here](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/pull/51).

## 0.1.0 (January 6th, 2023)

- added support for components defined with string syntax (`styled('div')` instead of `styled.div`) as requested
[here](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/issues/47). Added test cases for this syntax.
<!-- WE SEEM TO BE MISSING VERSION 1.0.0 and unintentionally published 0.1.0 after when it should have been 1.1.0 -->

## 0.0.40 (July 29, 2022)

- Re-added support for styled components defined within objects while fixing the
  [hang](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/issues/40). `jsx-ast-utils` needed
  to be upgraded to avoid an error with `ChainingExpressions`, but using the newer version of `jsx-ast-utils`
  may cause issues in some older environments.

## 0.0.40 (June 16, 2022)

- Reverted changes from 0.0.37, which were causing eslint to [hang](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/issues/40).

## 0.0.38, 0.0.39 (June 12, 2022)

- Changed the image links in the readme to externally hosted images so they are visible outside github on npm.

## 0.0.37 (June 2, 2022)

- Add support for styled components defined as objects. ([@pawelglosz](https://github.com/pawelglosz) in [#39](https://github.com/brendanmorrell/eslint-plugin-styled-components-a11y/pull/39))
