import { published } from '#lib/site.js';

// Every folder under src/routes/blog with a +page.md is a post.
// `?metadata` reads just the frontmatter and `?text` the plain text, so listing posts compiles
// nothing. This runs at build time only (it is under lib/server).
const files = import.meta.glob('/src/routes/blog/*/+page.md', {
	eager: true,
	query: '?metadata',
	import: 'default'
});
const text = import.meta.glob('/src/routes/blog/*/+page.md', {
	eager: true,
	query: '?text',
	import: 'default'
});

// About 200 words a minute. Good enough for "3 min read".
const minutes = (words) => Math.max(1, Math.round(words.split(/\s+/).length / 200));

export const posts = [
	...Object.entries(files).map(([path, meta]) => ({
		...meta,
		minutes: minutes(text[path].text),
		href: path.replace('/src/routes', '').replace('+page.md', '')
	})),
	...published.map((p) => ({ ...p, external: true }))
].sort((a, b) => b.date.localeCompare(a.date));
