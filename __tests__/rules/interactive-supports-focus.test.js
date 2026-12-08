const { RuleTester } = require('eslint');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { parse } = require('@babel/parser');
const jsxA11y = require('eslint-plugin-jsx-a11y-x').default;
const makeRule = require('../../src/utils/makeRule');
const parseOpeningElement = require('../../src/utils/nodeParsers/JSXOpeningElement');
const parserOptionsMapper = require('../utils/parserOptionsMapper');
const getSuggestion = require('../utils/getSuggestion.js');

const ruleTester = new RuleTester();
const makeStyledTestCases = require('../utils/makeStyledTestCases');

const ruleName = 'interactive-supports-focus';
const rule = makeRule(ruleName);
const expectedError = {
  message: "Elements with the 'button' interactive role must be focusable.",
  suggestions: 2,
};

// ## VALID
// <span onClick={someFunction} tabindex="0"></span>
const spanClickTabIndexZero = makeStyledTestCases({
  tag: 'span',
  attrs: '{ onClick:someFunction, tabIndex: "0" }',
  props: 'onClick={someFunction} tabindex="0"',
});
// <span onClick={someFunction} aria-hidden="true"></span>
const spanClickAriaHidden = makeStyledTestCases({
  tag: 'span',
  attrs: `{ onClick:someFunction, 'aria-hidden': "true" }`,
  props: 'onClick={someFunction} aria-hidden="true"',
});
// <button onClick={someFunction}></button>
const buttonClick = makeStyledTestCases({
  tag: 'button',
  attrs: `{ onClick:someFunction }`,
  props: 'onClick={someFunction}',
});

// ## INVALID
// fails when there is an `onClick` with no `tabIndex`
// <span onClick={someFunction}></span>
const spanClick = makeStyledTestCases({
  tag: 'span',
  attrs: `{ onClick:someFunction, role:'button' }`,
  props: 'onClick={someFunction} role="button"',
  errors: [expectedError],
});

ruleTester.run(ruleName, rule, {
  valid: [...spanClickTabIndexZero, ...spanClickAriaHidden, ...buttonClick],
  invalid: [...spanClick],
});

test('the focus suggestion inserts tabIndex after TSX type arguments', () => {
  const source = '<View<Props> role="button" onClick={click} />';
  const parserOptions = { plugins: ['estree', 'typescript', 'jsx'], ranges: true };
  const { openingElement } = parse(source, parserOptions).program.body[0].expression;
  const suggestions = [];
  const fixer = {
    insertTextAfter: ({ range }, text) => source.slice(0, range[1]) + text + source.slice(range[1]),
  };
  const context = {
    settings: {},
    options: [{ tabbable: ['button'] }],
    report({ suggest }) {
      suggestions.push(...suggest.map(({ fix }) => fix(fixer)));
    },
  };
  const styledComponents = { View: { tag: 'span', attrs: [] } };

  parseOpeningElement(context, styledComponents, jsxA11y.rules[ruleName]).JSXOpeningElement(openingElement);

  assert.deepEqual(suggestions, ['<View<Props> tabIndex={0} role="button" onClick={click} />']);
  assert.doesNotThrow(() => parse(suggestions[0], parserOptions));
});
