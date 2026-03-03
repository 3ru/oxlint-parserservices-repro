/**
 * Minimal ESLint plugin that demonstrates the parserServices gap.
 *
 * Rule "check-type-aware":
 *   On every MemberExpression, tries to read the receiver's type via
 *   parserServices.program / esTreeNodeToTSNodeMap.
 *   Reports whether type info was available or not.
 */
export default {
  meta: { name: "eslint-plugin-repro", version: "0.0.1" },
  rules: {
    "check-type-aware": {
      meta: {
        type: "problem",
        messages: {
          found:
            "type-aware OK: resolved receiver type '{{ typeName }}' for .{{ prop }}",
          missing:
            "type-aware MISSING: parserServices empty, cannot resolve .{{ prop }}",
          services:
            "parserServices shape: {{ keys }}",
        },
        schema: [],
      },
      create(context) {
        const ps =
          context.parserServices ||
          context.sourceCode?.parserServices ||
          {};

        const checker = ps.program?.getTypeChecker?.();
        const tsMap = ps.esTreeNodeToTSNodeMap;

        return {
          // Report parserServices shape once per file.
          Program(node) {
            context.report({
              node,
              messageId: "services",
              data: { keys: JSON.stringify(Object.keys(ps)) },
            });
          },
          // For each member access, try to resolve the receiver type.
          MemberExpression(node) {
            const prop = node.property?.name || node.property?.value;
            if (!prop) return;

            if (!checker || !tsMap) {
              context.report({
                node: node.property,
                messageId: "missing",
                data: { prop },
              });
              return;
            }

            const tsNode = tsMap.get(node.object);
            const t = tsNode && checker.getTypeAtLocation(tsNode);
            const typeName = t ? checker.typeToString(t) : "(unknown)";
            context.report({
              node: node.property,
              messageId: "found",
              data: { typeName, prop },
            });
          },
        };
      },
    },
  },
};
