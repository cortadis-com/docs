import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import Icons from 'unplugin-icons/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		Icons({ compiler: 'svelte' }),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') || filename.includes('~icons')
						? undefined
						: true
			},
			// Every page is prerendered; there is no fallback page.
			adapter: adapter({ strict: true }),
			prerender: {
				// A link to a page that doesn't exist fails the build.
				handleHttpError: 'fail',
				handleMissingId: 'fail'
			}
		})
	]
});
