import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-node';
import devtoolsJson from 'vite-plugin-devtools-json';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		mdsvex({ extensions: ['.svx'] }),
		sveltekit({
			extensions: ['.svelte', '.svx'],
			adapter: adapter()
		}),
		devtoolsJson()
	]
});
