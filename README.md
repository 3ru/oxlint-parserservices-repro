# oxlint-parserservices-repro

`sourceCode.parserServices` is empty on `.ts` files in oxlint JS plugins, causing type-aware rules to silently no-op.

## Reproduce

```sh
npm install

npx eslint --config eslint.config.mjs fixture.ts
npx oxlint@1.51.0 --config .oxlintrc.json fixture.ts
```

## Result

ESLint: parserServices has 12 keys, types resolved.

```
type-aware OK: resolved receiver type 'Set<number>' for .difference
type-aware OK: resolved receiver type 'ObjectConstructor' for .groupBy
```

oxlint: parserServices has 0 keys, types unavailable.

```
type-aware MISSING: parserServices empty, cannot resolve .difference
type-aware MISSING: parserServices empty, cannot resolve .groupBy
```
