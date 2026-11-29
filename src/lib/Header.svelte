<script>
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { nav, site } from '$lib/site.js';

	// "/" only matches the home page; every other link also matches its sub-pages.
	const current = (href) =>
		href === '/' ? page.url.pathname === base + '/' : page.url.pathname.startsWith(base + href);
</script>

<header>
	<div class="container bar">
		<a class="logo" href="{base}/">
			<img src="{base}/brand/drycreations-tag-color.svg" alt={site.title} width="209" height="48" />
		</a>
		<nav aria-label="Main">
			{#each nav as link}
				<a href={base + link.href} aria-current={current(link.href) ? 'page' : undefined}
					>{link.label}</a
				>
			{/each}
		</nav>
	</div>
</header>

<style>
	.bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3) var(--space-6);
		padding-block: var(--space-4);
	}
	.logo img {
		display: block;
		height: 48px;
		width: auto;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-1);
	}
	nav a {
		font-family: var(--font-typewriter);
		font-size: 15px;
		line-height: 20px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		padding: var(--space-2) var(--space-3);
		color: var(--ink-muted);
		text-decoration: none;
		border-bottom: 3px solid transparent;
	}
	nav a:hover {
		color: var(--ink);
	}
	/* The current page: violet fill, plus an ink rule so it also shows on paper. */
	nav a[aria-current='page'] {
		background: var(--violet);
		color: var(--on-violet);
		border-bottom-color: var(--ink);
	}
</style>
