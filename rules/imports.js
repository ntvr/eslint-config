const importsConfig = {
	rules: {
		'import/order': [
			'error',
			{
				groups: [
					'builtin',
					'external',
					'internal',
					['parent', 'sibling'],
					'index',
				],
				pathGroups: [
					{
						pattern: '..',
						group: 'parent',
					},
				],
				'newlines-between': 'always-and-inside-groups',
			},
		],

		'import/no-extraneous-dependencies': [
			'error',
			{
				devDependencies: true,
			},
		],
	},
};

module.exports = { importsConfig };
