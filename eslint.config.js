import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import { flatConfigs as importX } from 'eslint-plugin-import-x';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default [
  { ignores: ['build/', 'coverage/'] },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    plugins: { ...importX.recommended.plugins, '@stylistic': stylistic, 'react-hooks': reactHooks },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: globals.browser
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'no-unused-expressions': ['error', { allowShortCircuit: true, allowTernary: true }],
      '@stylistic/indent': ['error', 2],
      '@stylistic/comma-dangle': ['error', 'never'],
      'import-x/order': ['error', {
        groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
        'newlines-between': 'always-and-inside-groups'
      }]
    }
  },
  { files: ['*.config.js', 'scripts/**'], languageOptions: { globals: globals.node } },
  { files: ['src/service-worker.js'], languageOptions: { globals: globals.serviceworker } },
  { files: ['**/*.test.jsx', 'src/setupTests.js'], languageOptions: { globals: globals.vitest } }
];
