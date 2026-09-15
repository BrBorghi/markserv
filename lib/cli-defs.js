const cliDefs = {
	flags: {
		port: {
			shortFlag: 'p',
			default: '8642',
		},

		hotreload: {
			shortFlag: 'l',
			type: 'boolean',
			default: true,
		},

		browser: {
			shortFlag: 'b',
			type: 'boolean',
			default: true,
		},

		address: {
			shortFlag: 'a',
			default: 'localhost',
		},

		silent: {
			shortFlag: 's',
			type: 'boolean',
			default: false,
		},

		verbose: {
			shortFlag: 'v',
			type: 'boolean',
			default: false,
		},

		theme: {
			type: 'string',
			default: 'dark',
		},

		light: {
			type: 'boolean',
			default: false,
		},

		synthwave: {
			type: 'boolean',
			default: false,
		},

		templates: {
			type: 'boolean',
			default: false,
		},
	},
};

export default cliDefs;
