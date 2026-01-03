import js from '@eslint/js'
import ts from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'
import prettierConfig from 'eslint-config-prettier'

/** @type {import("eslint").Linter.FlatConfig[]} */
export default [
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        ...globals.browser,
      },
    },
    plugins: {
      '@typescript-eslint': ts,
      react,
      'react-hooks': reactHooks,
    },
    rules: {
      // TS базовые
      ...ts.configs.recommended.rules,
      // React базовые
      ...react.configs.flat.recommended.rules,
      // Новый JSX runtime (отключает react-in-jsx-scope)
      ...react.configs.flat['jsx-runtime'].rules,
      // React Hooks
      ...reactHooks.configs.recommended.rules,
      // Prettier
    },
  },
  js.configs.recommended,

  prettierConfig,
]
