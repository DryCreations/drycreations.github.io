<script>
	import { onMount } from 'svelte';
	import { base } from '#lib/base.js';
	import { page } from '$app/state';
	import { nav, site } from '#lib/site.js';
	import { initTheme, theme, toggleTheme } from '#lib/theme.svelte.js';

	onMount(initTheme);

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
				<a href={base + link.href} aria-current={current(link.href) ? 'page' : undefined}>
					{link.label}
				</a>
			{/each}
			<button onclick={toggleTheme} aria-label="Switch between light and dark">
				{theme.value === 'dark' ? 'Light' : 'Dark'}
			</button>
		</nav>
	</div>
</header>

<style>
	header {
		border-bottom: var(--stroke-frame) solid var(--ink);
	}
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
		width: 209px;
		height: 48px;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-1);
	}
	nav a,
	nav button {
		font-family: var(--font-typewriter);
		font-size: 15px;
		line-height: 20px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		padding: var(--space-2) var(--space-3);
		color: var(--ink-muted);
		text-decoration: none;
		border: 0;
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
	nav button {
		min-width: 4.5em; /* "Light" and "Dark" take the same room, so the bar never shifts */
		margin-left: var(--space-2);
		border: 2px solid var(--ink-muted);
		background: none;
		cursor: pointer;
	}
	nav button:hover {
		color: var(--ink);
		border-color: var(--ink);
	}
</style>
