// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const promisePlugin = require('eslint-plugin-promise');
const tsPlugin = require('@typescript-eslint/eslint-plugin');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],

    plugins: {
      promise: promisePlugin,
      '@typescript-eslint': tsPlugin,
    },

    rules: {
      'promise/no-missing-await': 'error',
      'promise/no-return-wrap': 'error',
      'promise/catch-or-return': 'warn',
      'promise/no-nesting': 'warn',
      'promise/no-promise-in-callback': 'warn',
      'promise/no-callback-in-promise': 'warn',
    },
  },
]);
