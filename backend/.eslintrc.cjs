module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  env: { node: true, es2022: true },
  extends: ['airbnb-base', 'plugin:@typescript-eslint/recommended', 'prettier'],
  plugins: ['@typescript-eslint'],
  rules: {
    'no-underscore-dangle': 'off',
    'no-console': 'off',
    'no-var': 'off',
    'vars-on-top': 'off',
    'class-methods-use-this': 'off',
    'import/extensions': [
      'error',
      'ignorePackages',
      {
        ts: 'never',
        tsx: 'never',
        js: 'never',
        jsx: 'never',
      },
    ],
    'import/no-extraneous-dependencies': [
      'error',
      {
        devDependencies: [
          '**/vite.config.ts',
          '**/vitest.config.ts',
          '**/*.test.ts',
          '**/*.spec.ts',
        ],
      },
    ],
    quotes: ['error', 'single', { avoidEscape: true }],
  },
  settings: {
    'import/resolver': { typescript: {} },
  },
};
