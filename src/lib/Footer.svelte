<script>
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { elsewhere, site } from '$lib/site.js';
	import Sketch from '$lib/Sketch.svelte';
	import { automata } from '$lib/sketches/automata.js';
	import { branches } from '$lib/sketches/branches.js';
	import { polygons } from '$lib/sketches/polygons.js';

	// Each page gets one of the sketches, picked from its address like the old site did.
	const sketches = [automata, polygons, branches];
	const pick = (path) =>
		sketches[[...path].reduce((sum, c) => sum + c.charCodeAt(0), 0) % sketches.length];
</script>

<footer>
	<!-- A generative sketch runs along the bottom of every page, as on the previous site. -->
	<div class="strip">
		{#key page.url.pathname}
			<Sketch sketch={pick(page.url.pathname)} />
		{/key}
	</div>
	<div class="container bar">
		<div class="maker">
			<img src="{base}/brand/drycreations-avatar.svg" alt="" width="40" height="40" />
			<p class="small muted">
				© {new Date().getFullYear()}
				{site.person}<br />Built with SvelteKit and MDsveX
			</p>
		</div>
		<ul>
			{#each elsewhere as link}
				<li><a href={link.href} rel="me noopener">{link.label}</a></li>
			{/each}
			<li><a href="{base}/rss.xml">RSS</a></li>
		</ul>
	</div>
</footer>

<style>
	footer {
		background: var(--bg-000);
	}
	.strip {
		height: 180px;
		border-top: var(--stroke-frame) solid var(--ink);
	}
	.bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-4) var(--space-6);
		padding-block: var(--space-6);
	}
	.maker {
		display: flex;
		align-items: center;
		gap: var(--space-3);
	}
	.maker p {
		margin: 0;
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-4);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	a {
		font-family: var(--font-typewriter);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink);
	}
</style>
