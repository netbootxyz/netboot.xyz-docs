const docusaurus = require('@docusaurus/eslint-plugin');

module.exports = [
  {
    ignores: ['build/**', '.docusaurus/**', 'node_modules/**'],
  },
  {
    files: ['src/**/*.{js,jsx,ts,tsx}'],
    plugins: {
      '@docusaurus': docusaurus,
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    rules: {
      ...docusaurus.configs.recommended.rules,
      '@docusaurus/string-literal-i18n-messages': 'off',
    },
  },
];
