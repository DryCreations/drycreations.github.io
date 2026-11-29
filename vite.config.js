import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import path from 'node:path';
import { defineConfig } from 'vite';

// mdsvex needs absolute paths with forward slashes, on Windows too.
const layout = (file) => path.resolve('src/lib', file).split(path.sep).join('/');

export default defineConfig({
	plugins: [
		sveltekit({
			extensions: ['.svelte', '.md'],
			adapter: adapter({ fallback: '404.html' }),
			// Stylesheets this small go straight into the page instead of a separate request.
			inlineStyleThreshold: 30000,
			// A user site (drycreations.github.io) is served from the root, so BASE_PATH stays empty.
			// relative: false keeps links as plain /blog/ paths, which the header compares against.
			paths: { base: process.env.BASE_PATH || '', relative: false },
			preprocess: [
				mdsvex({
					extension: '.md',
					// Markdown pages are posts unless their frontmatter says `layout: project`.
					layout: { _: layout('Post.svelte'), project: layout('Project.svelte') }
				})
			]
		})
	]
});
