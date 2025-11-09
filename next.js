// Modern ESLint 9 flat config for Next.js projects
const js = require('@eslint/js');
const globals = require('globals');


// Import plugins
const reactPlugin = require('eslint-plugin-react');
const reactHooksPlugin = require('eslint-plugin-react-hooks');
const importPlugin = require('eslint-plugin-import');
const jsxA11yPlugin = require('eslint-plugin-jsx-a11y');

const files = require('./files');

// Next.js ESLint plugin
let nextPlugin;
try {
	nextPlugin = require('eslint-config-next');
} catch {
	// eslint-disable-next-line no-console
	console.warn('eslint-config-next not found. Install it for Next.js specific rules.');
	nextPlugin = null;
}

// TypeScript plugins
let typescriptPlugin;
let typescriptParser;
try {
	typescriptPlugin = require('@typescript-eslint/eslint-plugin');
	typescriptParser = require('@typescript-eslint/parser');
} catch {
	typescriptPlugin = null;
	typescriptParser = null;
}

const configs = [
	js.configs.recommended,
	
	// Base React configuration
	{
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'module',
			globals: {
				...globals.browser,
				...globals.node,
				...globals.es2022,
			},
			parserOptions: {
				ecmaFeatures: {
					jsx: true,
				},
			},
		},
		plugins: {
			react: reactPlugin,
			'react-hooks': reactHooksPlugin,
			import: importPlugin,
			'jsx-a11y': jsxA11yPlugin,
		},
		settings: {
			react: {
				version: '19.0',
			},
			'import/resolver': {
				'eslint-import-resolver-typescript': {
					alwaysTryTypes: true,
				},
			},
		},
		rules: {
			...reactPlugin.configs.recommended.rules,
			...reactPlugin.configs['jsx-runtime'].rules,
			...reactHooksPlugin.configs.recommended.rules,
			// React 19 optimizations for Next.js
			'react/react-in-jsx-scope': 'off',
			'react/jsx-uses-react': 'off',
			'react/jsx-key': ['error', { 
				checkFragmentShorthand: true,
				checkKeyMustBeforeSpread: true,
				warnOnDuplicates: true
			}],
			'react/no-deprecated': 'error',
		},
	},
];

// Add Next.js configuration if available
if (nextPlugin) {
	configs.push({
		plugins: {
			'@next/next': nextPlugin,
		},
		rules: {
			...nextPlugin.rules,
		},
	});
}

// Add TypeScript configuration if available
if (typescriptPlugin && typescriptParser) {
	configs.push({
		files: files.typescript,
		languageOptions: {
			parser: typescriptParser,
			parserOptions: {
				ecmaVersion: 2022,
				sourceType: 'module',
				ecmaFeatures: {
					jsx: true,
				},
				project: './tsconfig.json',
				warnOnUnsupportedTypeScriptVersion: true,
			},
		},
		plugins: {
			'@typescript-eslint': typescriptPlugin,
		},
		rules: {
			...typescriptPlugin.configs.recommended.rules,
			'react/prop-types': 'off',
			'react/require-default-props': 'off',
			'jsx-a11y/control-has-associated-label': 'off',
			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': 'error',
			'no-shadow': 'off',
			'@typescript-eslint/no-shadow': 'error',
			'no-use-before-define': 'off',
			'@typescript-eslint/no-use-before-define': 'error',
			// Note: @typescript-eslint/indent is deprecated in ESLint v9
		},
	});
}

module.exports = configs;
