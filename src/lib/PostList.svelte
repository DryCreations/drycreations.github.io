<script>
	import { base } from '#lib/base.js';
	import { formatDate } from '#lib/date.js';

	let { posts } = $props();
</script>

<ul>
	{#each posts as post (post.href)}
		<li>
			<p class="small muted meta">
				<time datetime={post.date}>{formatDate(post.date)}</time>
				{#each post.categories ?? [] as category}
					<a class="tag" href="{base}/blog/?tag={encodeURIComponent(category)}">{category}</a>
				{/each}
			</p>
			<a
				class="title"
				href={post.external ? post.href : base + post.href}
				rel={post.external ? 'noopener' : undefined}
			>
				{post.title}{post.external ? ' ↗' : ''}
			</a>
			{#if post.excerpt}<p class="excerpt">{post.excerpt}</p>{/if}
		</li>
	{/each}
</ul>

<style>
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: var(--space-2);
		justify-items: start;
		padding-block: var(--space-4);
		border-bottom: 1px solid var(--line);
	}
	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2);
		margin: 0;
	}
	.title {
		font-family: var(--font-display);
		font-size: 24px;
		line-height: 1.1;
		text-transform: uppercase;
		color: var(--ink);
		text-decoration: none;
	}
	.title:hover {
		color: var(--violet-text);
	}
	.excerpt {
		margin: 0;
		max-width: 68ch;
	}
</style>
