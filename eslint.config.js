import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import prettier from "eslint-plugin-prettier";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import unusedImports from "eslint-plugin-unused-imports";
import globals from "globals";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{js,jsx}"],
    extends: [js.configs.recommended, reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: {
      prettier,
      "unused-imports": unusedImports,
      "simple-import-sort": simpleImportSort,
    },
    rules: {
      "no-unused-vars": "off",
      "unused-imports/no-unused-imports": "error",
      "react-hooks/set-state-in-effect": "off",
      "prettier/prettier": [
        "error",
        {
          singleQuote: false,
          printWidth: 120,
          tabWidth: 2,
        },
      ],
      "simple-import-sort/imports": [
        "error",
        {
          groups: [["^\\u0000"], ["^node:", "^@?\\w"], ["^"], ["^\\."]],
        },
      ],
      "simple-import-sort/exports": "error",
    },
  },
]);
