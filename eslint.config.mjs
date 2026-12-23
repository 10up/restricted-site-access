/**
 * ESLint flat config. Extends the `@wordpress/scripts` default config.
 */

/**
 * WordPress dependencies
 */
import defaultConfig from '@wordpress/scripts/config/eslint.config.cjs';

export default [
	{
		ignores: [
			'artifacts/**',
			'assets/js/build/**',
			'node_modules/**',
			'release/**',
			'vendor/**',
		],
	},
	...defaultConfig,
	{
		files: [ 'assets/js/src/**/*.js' ],
		languageOptions: {
			globals: {
				ajaxurl: 'readonly',
				jQuery: 'readonly',
				rsaAdmin: 'readonly',
				rsaSettings: 'readonly',
			},
		},
	},
];
