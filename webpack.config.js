/**
 * External dependencies
 */
const path = require( 'path' );

/**
 * WordPress dependencies
 */
const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );

module.exports = {
	...defaultConfig,
	entry: {
		admin: './assets/js/src/admin.js',
		settings: './assets/js/src/settings.js',
	},
	output: {
		path: path.resolve( __dirname, 'assets/js/build' ),
		filename: '[name].min.js',
	},
};
