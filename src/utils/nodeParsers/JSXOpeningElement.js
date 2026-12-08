const mergeStyledAttrsWithNodeAttrs = require('../mergeStyledAttrsWithNodeAttrs');
const getAsProp = require('../getAsProp');
const mapChainExpressions = require('../mapChainExpressions');

module.exports = (context, styledComponents, rule) => ({
  JSXOpeningElement(node) {
    try {
      let elementName = node.name.name;

      if (!elementName && node.name.type === 'JSXMemberExpression') {
        elementName = `${node.name.object.name}.${node.name.property.name}`;
      }

      const styledComponent = styledComponents[elementName];

      if (styledComponent) {
        const { tag, attrs } = styledComponent;
        const originalNodeAttr = node.attributes;
        const originalNodeName = node.name;

        try {
          const allAttrs = mergeStyledAttrsWithNodeAttrs(attrs, originalNodeAttr);
          const asProp = getAsProp(allAttrs);
          node.attributes = mapChainExpressions(allAttrs);

          // Suggestions insert attributes after the name, including any TSX type arguments.
          const nameEnd = node.typeArguments ?? node.typeParameters ?? originalNodeName;
          node.name = {
            type: 'JSXIdentifier',
            name: asProp || tag,
            loc: { start: originalNodeName.loc.start, end: nameEnd.loc.end },
            range: [originalNodeName.range[0], nameEnd.range[1]],
            parent: originalNodeName.parent,
          };
          // if we haven't discovered what type of tag the component is based off, bail
          if (!(asProp || tag)) return;
          rule.create(context).JSXOpeningElement(node);
        } finally {
          node.name = originalNodeName;
          node.attributes = originalNodeAttr;
        }
      }
    } catch {}
  },
});
