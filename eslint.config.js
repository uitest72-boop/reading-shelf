import js from '@eslint/js';
import sonarjs from 'eslint-plugin-sonarjs';
import globals from 'globals';
import unicorn from 'eslint-plugin-unicorn';

export default [
  { ignores: ['dist'] },
  js.configs.recommended,
  unicorn.configs.recommended,
  sonarjs.configs.recommended,
  { languageOptions: { globals: globals.browser } },
  {
    files: ['eslint.config.js', 'vite.config.js'],
    languageOptions: { globals: globals.node },
  },
];
