// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
   // 覆盖规则（新增一个块）
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    rules: {
      // 设为 'warn' 或直接 'off'
      'react/display-name': 'off',
      // 也可以只降级：
      // 'react/display-name': 'warn',
    },
  },
]);
