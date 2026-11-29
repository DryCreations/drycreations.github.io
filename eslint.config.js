import prettier from 'eslint-config-prettier';
import js from '@eslint/js';
import { includeIgnoreFile } from '@eslint/compat';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';
import { fileURLToPath } from 'node:url';
const gitignorePath = fileURLToPath(new URL('./.gitignore', import.meta.url));

/** @type {import('eslint').Linter.Config[]} */
export default [
	includeIgnoreFile(gitignorePath),
	js.configs.recommended,
	...svelte.configs['flat/recommended'],
	prettier,
	...svelte.configs['flat/prettier'],
	{
		rules: {
			// links are built with the base helper in src/lib/base.js
			'svelte/no-navigation-without-resolve': 'off',
			// lists here are static, so keys add nothing
			'svelte/require-each-key': 'off'
		},
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
				// Svelte runes used in .svelte.js modules
				$state: 'readonly'
			}
		}
	}
];
