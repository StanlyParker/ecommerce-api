import vuePlugin from "eslint-plugin-vue";
import vueParser from "vue-eslint-parser";
import tseslint from "typescript-eslint";
import tsParser from "@typescript-eslint/parser";
import prettier from "eslint-config-prettier";

export default [
  {
    files: ["**/*.ts", "**/*.vue"],
    languageOptions: {
      parser: vueParser,
      ecmaVersion: 2020,
      sourceType: "module",
      parserOptions: {
        parser: tsParser,
        ecmaVersion: 2020,
        sourceType: "module",
      },
    },
    plugins: {
      vue: vuePlugin,
      "@typescript-eslint": tseslint.plugin,
    },
    rules: {
      ...vuePlugin.configs["vue3-recommended"].rules,
      ...tseslint.configs.recommended.rules,
      ...prettier.rules,
      "import/extensions": "off",
      "import/no-extraneous-dependencies": "off",
    },
  },
];
