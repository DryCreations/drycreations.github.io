import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		// Markdown pages (posts and projects). mdsvex 1 is a Vite plugin with its own parser.
		mdsvex({
			extensions: ['.md'],
			// Posts use the default template; a project says `template: project` in its frontmatter.
			templates: { default: '#lib/Post.svelte', project: '#lib/Project.svelte' },
			smart_punctuation: true,
			highlight: { on_unknown_language: 'plain' }
		}),
		sveltekit({
			extensions: ['.svelte', '.md'],
			adapter: adapter({ fallback: '404.html' }),
			// Stylesheets this small go straight into the page instead of a separate request.
			inlineStyleThreshold: 30000,
			// A user site (drycreations.github.io) is served from the root, so BASE_PATH stays empty.
			// relative: false keeps links as plain /blog/ paths, which the header compares against.
			paths: { base: process.env.BASE_PATH || '', relative: false }
		})
	]
});
