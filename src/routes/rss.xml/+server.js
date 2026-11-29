import { posts } from '$lib/server/posts.js';
import { site } from '$lib/site.js';

export const prerender = true;

const escape = (s = '') => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function GET() {
	const items = posts
		.map((post) => {
			const url = post.external ? post.href : site.url + post.href;
			return `
    <item>
      <title>${escape(post.title)}</title>
      <description>${escape(post.excerpt)}</description>
      <pubDate>${new Date(post.date + 'T00:00:00Z').toUTCString()}</pubDate>
      <link>${url}</link>
      <guid>${url}</guid>
    </item>`;
		})
		.join('');

	const feed = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>${site.title}</title>
    <link>${site.url}</link>
    <description>${escape(site.description)}</description>${items}
  </channel>
</rss>`;

	return new Response(feed, { headers: { 'Content-Type': 'application/rss+xml' } });
}
