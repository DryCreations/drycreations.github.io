import adapter from '@sveltejs/adapter-static';
import { mdsvex } from 'mdsvex';
import path from 'node:path';

// mdsvex needs an absolute path with forward slashes, on Windows too.
const postLayout = path.resolve('src/lib/Post.svelte').split(path.sep).join('/');

/** @type {import('@sveltejs/kit').Config} */
const config = {
	extensions: ['.svelte', '.md'],
	kit: {
		adapter: adapter({ fallback: '404.html' }),
		// A user site (drycreations.github.io) is served from the root, so BASE_PATH stays empty.
		// relative: false keeps links as plain /blog/ paths, which the header compares against.
		paths: { base: process.env.BASE_PATH || '', relative: false }
	},
	preprocess: [
		mdsvex({
			extension: '.md',
			// Every Markdown page under src/routes/blog is a post and gets this layout.
			layout: { _: postLayout }
		})
	]
};

export default config;
