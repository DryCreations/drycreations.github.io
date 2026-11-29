import { posts } from '$lib/server/posts.js';
import { projects } from '$lib/server/projects.js';

// For a project page: the posts tagged with it (its `tag`, or its title if it has none).
export function load({ url }) {
	const project = projects.find((p) => p.href === url.pathname);
	if (!project) return { projects };
	const tag = project.tag ?? project.title;
	return { projects, related: posts.filter((p) => p.categories?.includes(tag)) };
}
