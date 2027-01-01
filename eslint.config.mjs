import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import cypress from 'eslint-plugin-cypress';

export default defineConfig([
	...nextVitals,
	{
		files: ['cypress/**/*.{js,ts}'],
		extends: [cypress.configs.recommended],
	},
	globalIgnores(['.next/**', 'out/**', 'build/**', 'coverage/**', 'next-env.d.ts', 'cypress/example_e2e/**']),
]);
