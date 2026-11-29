import { published } from '$lib/site.js';

// Every folder under src/routes/blog with a +page.md is a post. Its frontmatter is the metadata.
// This runs at build time only (it is under lib/server), so visitors never download every post to see a list.
const files = import.meta.glob('/src/routes/blog/*/+page.md', { eager: true, import: 'metadata' });
const text = import.meta.glob('/src/routes/blog/*/+page.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

// About 200 words a minute, code and markup included. Good enough for "3 min read".
const minutes = (raw) => Math.max(1, Math.round(raw.split(/\s+/).length / 200));

export const posts = [
	...Object.entries(files).map(([path, meta]) => ({
		...meta,
		minutes: minutes(text[path]),
		href: path.replace('/src/routes', '').replace('+page.md', '')
	})),
	...published.map((p) => ({ ...p, external: true }))
].sort((a, b) => b.date.localeCompare(a.date));
