const assert = require('node:assert/strict');
const { test } = require('node:test');
const { ESLint, Linter } = require('eslint');
const jsxA11y = require('eslint-plugin-jsx-a11y-x').default;
const styledA11y = require('../src');

const [major, minor] = ESLint.version.split('.').map(Number);
const supportsNamedExtends = major > 9 || (major === 9 && minor >= 22);

test('flatConfigs is a compatibility alias for configs', () => {
  assert.equal(styledA11y.flatConfigs, styledA11y.configs);
});

for (const name of ['recommended', 'strict']) {
  test(`configs.${name} works alongside the JSX a11y preset and manual plugin registration`, () => {
    const messages = new Linter().verify(
      'const Image = styled.img``; <><Image /><img /><Image alt="A cat" /></>;',
      [
        jsxA11y.configs[name],
        styledA11y.configs[name],
        { plugins: { 'styled-components-a11y': styledA11y } },
      ],
    );

    assert.deepEqual(messages.map(({ ruleId }) => ruleId), [
      'styled-components-a11y/alt-text',
      'jsx-a11y-x/alt-text',
    ]);
  });

  test(
    `configs.${name} can be extended by name using the imported plugin`,
    { skip: supportsNamedExtends ? false : 'Named extends requires ESLint 9.22 or later' },
    () => {
      const { defineConfig } = require('eslint/config');
      const config = defineConfig({
        files: ['**/*.jsx'],
        plugins: { 'styled-components-a11y': styledA11y },
        extends: [`styled-components-a11y/${name}`],
      });
      const messages = new Linter().verify('const Image = styled.img``; <Image />;', config, {
        filename: 'example.jsx',
      });

      assert.deepEqual(messages.map(({ ruleId }) => ruleId), ['styled-components-a11y/alt-text']);
    },
  );
}

for (const settingsKey of ['jsx-a11y', 'jsx-a11y-x']) {
  test(`styled rules use custom components from settings.${settingsKey}`, () => {
    const messages = new Linter().verify(
      'const Image = styled(CustomImage)``; <Image />;',
      [
        styledA11y.configs.recommended,
        { settings: { [settingsKey]: { components: { CustomImage: 'img' } } } },
      ],
    );

    assert.deepEqual(messages.map(({ ruleId }) => ruleId), ['styled-components-a11y/alt-text']);
  });
}

test('styled rules merge both settings maps and prefer jsx-a11y-x for shared names', () => {
  const messages = new Linter().verify(
    [
      'const Legacy = styled(OldImage)``;',
      'const Current = styled(NewImage)``;',
      'const Shared = styled(SharedComponent)``;',
      '<Legacy />;',
      '<Current />;',
      '<Shared />;',
    ].join('\n'),
    [
      styledA11y.configs.recommended,
      {
        settings: {
          'jsx-a11y': { components: { OldImage: 'img', SharedComponent: 'img' } },
          'jsx-a11y-x': { components: { NewImage: 'img', SharedComponent: 'div' } },
        },
      },
    ],
  );

  assert.deepEqual(messages.map(({ ruleId, line }) => [ruleId, line]), [
    ['styled-components-a11y/alt-text', 4],
    ['styled-components-a11y/alt-text', 5],
  ]);
});

test('the lang rule checks the lang attribute on a styled html element', () => {
  const messages = new Linter().verify(
    'const Page = styled.html``; <><Page lang="invalid" /><Page lang="en" /></>;',
    [
      styledA11y.configs.recommended,
      { rules: { 'styled-components-a11y/lang': 'error' } },
    ],
  );

  assert.deepEqual(messages.map(({ ruleId }) => ruleId), ['styled-components-a11y/lang']);
});
