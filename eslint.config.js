import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import hooks from 'eslint-plugin-react-hooks'

export default [
  { ignores: ['dist/**', 'script.js', 'script-old.js', 'cloudflare-worker/.wrangler/**', 'cloudflare-worker/node_modules/**'] },
  js.configs.recommended,
  {
    files: ['cloudflare-worker/**/*.js'],
    languageOptions: {
      globals: globals.serviceworker,
    },
  },
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { react, 'react-hooks': hooks },
    rules: {
      'react/jsx-uses-vars': 'error',
      ...hooks.configs.recommended.rules,
    },
  },
]
