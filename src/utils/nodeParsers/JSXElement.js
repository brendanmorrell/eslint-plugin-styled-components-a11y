const mergeStyledAttrsWithNodeAttrs = require('../mergeStyledAttrsWithNodeAttrs');
const getAsProp = require('../getAsProp');

module.exports = (context, styledComponents, rule) => ({
  JSXElement(node) {
    try {
      let elementName = node.openingElement.name.name;

      if (!elementName && node.openingElement.name.type === 'JSXMemberExpression') {
        elementName = `${node.openingElement.name.object.name}.${node.openingElement.name.property.name}`;
      }

      const styledComponent = styledComponents[elementName];

      if (styledComponent) {
        const { tag, attrs } = styledComponent;
        const originalNodeAttr = node.openingElement.attributes;
        const originalNodeName = node.openingElement.name;

        try {
          const allAttrs = mergeStyledAttrsWithNodeAttrs(attrs, originalNodeAttr);
          const asProp = getAsProp(allAttrs);
          node.openingElement.attributes = allAttrs;

          // Use a JSXIdentifier so the JSX a11y rule sees the underlying tag.
          node.openingElement.name = {
            type: 'JSXIdentifier',
            name: asProp || tag,
            loc: originalNodeName.loc,
            range: originalNodeName.range,
            parent: originalNodeName.parent,
          };
          // if we haven't discovered what type of tag the component is based off, bail
          if (!(asProp || tag)) return;
          rule.create(context).JSXElement(node);
        } finally {
          node.openingElement.name = originalNodeName;
          node.openingElement.attributes = originalNodeAttr;
        }
      }
    } catch {}
  },
});
