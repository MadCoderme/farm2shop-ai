const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['**/dist/*', '**/.expo/*', '**/.turbo/*', '**/node_modules/*'],
  },
]);
