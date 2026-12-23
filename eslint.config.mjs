import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import playwright from 'eslint-plugin-playwright';
import prettierConfig from 'eslint-config-prettier';
import tseslint from 'typescript-eslint';

export default defineConfig([
  // Generated reports are not our code
  globalIgnores(['playwright-report/', 'test-results/']),

  // General JavaScript and TypeScript rules
  js.configs.recommended,
  tseslint.configs.recommended,

  // Playwright rules for tests and page objects (e.g. missing await, networkidle, waitForTimeout)
  {
    files: ['**/*.ts'],
    extends: [playwright.configs['flat/recommended']],
  },

  // Must be last: turns off ESLint formatting rules, formatting is Prettier's job
  prettierConfig,
]);
