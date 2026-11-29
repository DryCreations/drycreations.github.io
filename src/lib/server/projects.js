// Every folder under src/routes/projects with a +page.md is a project. Its frontmatter is the card.
// Build time only, like posts.js.
const files = import.meta.glob('/src/routes/projects/*/+page.md', {
	eager: true,
	query: '?metadata',
	import: 'default'
});

export const projects = Object.entries(files)
	.map(([path, meta]) => ({
		...meta,
		href: path.replace('/src/routes', '').replace('+page.md', '')
	}))
	.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
