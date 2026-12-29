import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

// Métodos do `vi` que criam mocks, spies ou stubs (seções "Mock Modules" e
// "Mocking Functions and Objects" da API do Vitest).
const viMockMethods = [
  "mock",
  "doMock",
  "importMock",
  "fn",
  "mockObject",
  "spyOn",
  "when",
  "stubGlobal",
  "stubEnv",
];

const eslintConfig = defineConfig([
  // Regras recomendadas do JavaScript.
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  // Regras recomendadas do Vitest, aplicadas apenas aos arquivos de teste.
  {
    files: ["tests/**/*.test.js"],
    ...vitest.configs.recommended,
  },
  // Os testes acessam o servidor e o banco de verdade, sem mocks.
  {
    files: ["tests/**/*.test.js"],
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        Object.fromEntries(
          viMockMethods.map((method) => [
            method,
            `Não use \`vi.${method}\`: os testes acessam o servidor e o banco de verdade, sem mocks (veja "Testes" no AGENTS.md).`,
          ]),
        ),
      ],
    },
  },
  // Desativa regras do ESLint que conflitam com o Prettier.
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
