import tseslint from "typescript-eslint";
import plugin from "./plugin.mjs";

export default [
  {
    files: ["fixture.ts"],
    plugins: { repro: plugin },
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: { projectService: true },
    },
    rules: { "repro/check-type-aware": "warn" },
  },
];
