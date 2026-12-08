const { rules } = require('eslint-plugin-jsx-a11y-x').default;
const path = require('path');

const collectStyledComponentData = require('./collectStyledComponentData');
const ruleNameToTypeDict = require('./ruleNameToTypeDict');

module.exports = (name) => ({
  meta: rules[name].meta,
  create(context) {
    const { settings } = context;
    const legacySettings = settings['jsx-a11y'];
    const jsxA11ySettings = settings['jsx-a11y-x'];
    const ruleContext = legacySettings
      ? Object.create(context, {
          settings: {
            value: {
              ...settings,
              'jsx-a11y-x': {
                ...legacySettings,
                ...jsxA11ySettings,
                components: { ...legacySettings.components, ...jsxA11ySettings?.components },
              },
            },
          },
        })
      : context;
    const nodeParserPath = path.join(__dirname, 'nodeParsers', ruleNameToTypeDict[name]);
    const rule = rules[name];
    const styledComponents = {};
    const nodesArray = [];
    const parserMapping = {
      JSXOpeningElement: 'JSXOpeningElement',
      JSXElement: 'JSXElement',
      JSXAttribute: 'JSXOpeningElement',
    };
    const parsedElement = parserMapping[ruleNameToTypeDict[name]];
    return {
      ...collectStyledComponentData(styledComponents, ruleContext),
      [parsedElement]: (node) => nodesArray.push(node),
      'Program:exit': () => {
        const parser = require(nodeParserPath)(ruleContext, styledComponents, rule);
        nodesArray.forEach((node) => parser[parsedElement](node));
      },
    };
  },
});
