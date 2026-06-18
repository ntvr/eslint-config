const stylistic = (() => {
	try {
		return require('@stylistic/eslint-plugin');
	} catch {
		// eslint-disable-next-line no-console
		console.warn('@stylistic/eslint-plugin not found. Install it for formatting rules.');
		return null;
	}
})();

const stylisticConfig = stylistic ? {
	plugins: {
		'@stylistic': stylistic,
	},
	rules: {
		'@stylistic/max-len': [
			'error',
			{
				code: 120,
				tabWidth: 4,
				ignoreUrls: true,
				ignoreComments: false,
				ignoreRegExpLiterals: true,
				ignoreStrings: true,
				ignoreTemplateLiterals: true,
			},
		],

		'@stylistic/indent': ['error', 'tab',
			{
				SwitchCase: 1,
				VariableDeclarator: 1,
				outerIIFEBody: 1,
				MemberExpression: 1,
				FunctionDeclaration: {
					parameters: 1,
					body: 1,
				},
				FunctionExpression: {
					parameters: 1,
					body: 1,
				},
				CallExpression: {
					arguments: 1,
				},
			},
		],

		'@stylistic/member-delimiter-style': ['error', {
			multiline: {
				delimiter: 'comma',
				requireLast: true,
			},
			singleline: {
				delimiter: 'comma',
				requireLast: false,
			},
		}],

		'@stylistic/jsx-indent': ['error', 'tab'],
		'@stylistic/jsx-indent-props': ['error', 'tab'],
	},
} : {};

module.exports = stylisticConfig;
