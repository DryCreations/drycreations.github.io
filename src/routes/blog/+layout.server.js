import { posts } from '#lib/server/posts.js';

// For a post page: its reading time and the posts on either side of it.
export function load({ url }) {
	const own = posts.filter((p) => !p.external);
	const i = own.findIndex((p) => p.href === url.pathname);
	if (i < 0) return {};
	const brief = (p) => p && { title: p.title, href: p.href };
	return { minutes: own[i].minutes, newer: brief(own[i - 1]), older: brief(own[i + 1]) };
}
