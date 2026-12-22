const { readdirSync } = require('node:fs');
const path = require('node:path');

const expo = require('eslint-config-expo/flat');
const prettier = require('eslint-config-prettier');
const { defineConfig } = require('eslint/config');

const at = (...parts) => path.join(__dirname, 'src', ...parts);
const features = readdirSync(at('features'));

module.exports = defineConfig([
  {
    ignores: ['dist/**', '.expo/**', 'src/shared/api/generated.ts', 'src/shared/db/migrations/**'],
  },
  expo,
  prettier,
  {
    files: ['*.config.js'],
    languageOptions: { sourceType: 'commonjs', globals: { __dirname: 'readonly' } },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      'max-lines': ['warn', { max: 200, skipBlankLines: true, skipComments: true }],
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            ...features.map((feature) => ({
              target: at('features', feature),
              from: at('features'),
              except: [`./${feature}`],
              message: 'A feature may import from shared, never from another feature.',
            })),
            {
              target: at('shared'),
              from: [at('features'), at('app')],
              message: 'Shared code must not depend on features or routes.',
            },
          ],
        },
      ],
    },
  },
]);
