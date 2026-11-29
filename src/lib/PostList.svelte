<script>
	// A list of posts as rows: a small picture, then date, tags, title and one line.
	// Posts without a cover get a brand pattern tile, so every row has the same shape.
	import { base } from '#lib/base.js';
	import { formatDate } from '#lib/date.js';

	let { posts } = $props();
	const patterns = ['', 'pattern-lids', 'pattern-hatch'];
	const link = (post) => (post.external ? post.href : base + post.href);
</script>

<ul>
	{#each posts as post, i (post.href)}
		<li>
			<a
				class="thumb"
				href={link(post)}
				tabindex="-1"
				aria-hidden="true"
				rel={post.external ? 'noopener' : undefined}
			>
				{#if post.thumb}
					<img src={base + post.thumb} alt="" width="480" height="300" loading="lazy" />
				{:else}
					<span class="pattern {patterns[i % patterns.length]}"></span>
				{/if}
			</a>
			<div class="text">
				<p class="small muted meta">
					<time datetime={post.date}>{formatDate(post.date)}</time>
					{#each post.categories ?? [] as category}
						<a class="tag" href="{base}/blog/?tag={encodeURIComponent(category)}">{category}</a>
					{/each}
				</p>
				<a class="title" href={link(post)} rel={post.external ? 'noopener' : undefined}>
					{post.title}{post.external ? ' ↗' : ''}
				</a>
				{#if post.excerpt}<p class="excerpt">{post.excerpt}</p>{/if}
			</div>
		</li>
	{/each}
</ul>

<style>
	ul {
		display: grid;
		gap: var(--space-4);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		display: grid;
		grid-template-columns: 160px minmax(0, 1fr);
		border: var(--stroke-frame) solid var(--ink);
		background: var(--bg-200);
	}
	li:hover {
		box-shadow: var(--shadow-print);
	}
	.thumb {
		display: block;
		border-right: var(--stroke-frame) solid var(--ink);
		background: var(--bg-000);
	}
	.thumb img,
	.thumb span {
		display: block;
		width: 100%;
		height: 100%;
		min-height: 104px;
		object-fit: cover;
	}
	.text {
		display: grid;
		align-content: center;
		gap: var(--space-2);
		justify-items: start;
		padding: var(--space-3) var(--space-4);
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
		font-size: 20px;
		line-height: 1.15;
		text-transform: uppercase;
		color: var(--ink);
		text-decoration: none;
	}
	.title:hover {
		color: var(--violet-text);
	}
	.excerpt {
		margin: 0;
		font-size: 14px;
		line-height: 22px;
	}
	@media (max-width: 520px) {
		li {
			grid-template-columns: 96px minmax(0, 1fr);
		}
	}
</style>
