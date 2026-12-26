import { defineConfig } from 'vitest/config';

export default defineConfig({
	resolve: {
		alias: {
			// The obsidian package ships types only, so tests have to mock it
			obsidian: 'obsidian/obsidian.d.ts',
		},
	},
	test: {
		include: ['src/**/*.test.ts'],
	},
});
