import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import prettier from 'eslint-config-prettier';

export default [
  { ignores: ['node_modules/', 'playwright-report/', 'test-results/'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ...playwright.configs['flat/recommended'],
    files: ['tests/**', 'pages/**', 'fixtures/**'],
  },
  {
    files: ['tests/ui/**'],
    rules: { 'playwright/no-raw-locators': 'error' },
  },
  {
    files: ['commitlint.config.cjs'],
    languageOptions: {
      globals: {
        module: 'readonly',
      },
    },
  },
  prettier,
];
