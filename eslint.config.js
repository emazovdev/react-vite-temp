import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import prettierConfig from 'eslint-config-prettier'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
	globalIgnores(['dist', 'build', 'coverage', 'node_modules']),

	// базовые правила для JS/TS
	{
		files: ['**/*.{ts,tsx,js,jsx}'],
		extends: [js.configs.recommended, ...tseslint.configs.recommended],
		languageOptions: {
			ecmaVersion: 2022,
			globals: globals.browser,
		},
		rules: {
			// полезные мелочи (опционально)
			'no-console': 'off',
		},
	},

	// react hooks + refresh
	{
		files: ['**/*.{tsx,jsx}'],
		extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
	},

	prettierConfig,
])
