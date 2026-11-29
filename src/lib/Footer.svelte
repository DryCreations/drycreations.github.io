<script>
	import { base } from '#lib/base.js';
	import { page } from '$app/state';
	import { elsewhere, site } from '#lib/site.js';
	import Sketch from '#lib/Sketch.svelte';
	import { sketchFor } from '#lib/sketches/index.js';
</script>

<footer>
	<!-- A generative sketch fills the footer on every page. The text sits on cards above it. -->
	{#key page.url.pathname}
		<Sketch sketch={sketchFor(page.url.pathname)} options={{ seeds: 4 }} fill />
	{/key}
	<div class="container bar">
		<div class="card maker">
			<img src="{base}/brand/drycreations-avatar.svg" alt="" width="40" height="40" />
			<p class="small">
				© {new Date().getFullYear()}
				{site.person}<br /><span class="muted">Built with SvelteKit and MDsveX</span>
			</p>
		</div>
		<ul class="card">
			{#each elsewhere as link (link.href)}
				<li><a href={link.href} rel="me noopener">{link.label}</a></li>
			{/each}
			<li><a href="{base}/rss.xml">RSS</a></li>
		</ul>
	</div>
</footer>

<style>
	footer {
		position: relative;
		display: flex;
		align-items: flex-end;
		min-height: 300px;
		border-top: var(--stroke-frame) solid var(--ink);
		background: var(--bg-000);
	}
	.bar {
		position: relative;
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: var(--space-4);
		padding-block: var(--space-6);
	}
	.card {
		padding: var(--space-3) var(--space-4);
		border: var(--stroke-frame) solid var(--ink);
		background: var(--bg-100);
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
		list-style: none;
	}
	a {
		font-family: var(--font-typewriter);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink);
	}
</style>
