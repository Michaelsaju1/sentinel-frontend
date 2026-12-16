import { defineEnvVars } from '@sveltejs/kit/env';

function optional(value: string | undefined) {
	return value || undefined;
}

export const variables = defineEnvVars({
	API_URL: {
		description: 'Base URL of the Sentinel backend. Defaults to http://localhost:5000.',
		schema: optional
	},
	DATABASE_URL: { schema: optional }
});
