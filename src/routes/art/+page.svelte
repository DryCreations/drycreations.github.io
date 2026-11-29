<script>
	import { base } from '$app/paths';
	import { site } from '$lib/site.js';

	// static/art/thumb and static/art/full hold the same file names: piece-01.jpg ... piece-25.jpg.
	// To add a piece, drop both sizes in and raise the count.
	const count = 25;
	const pieces = Array.from(
		{ length: count },
		(_, i) => `piece-${String(i + 1).padStart(2, '0')}.jpg`
	);
</script>

<svelte:head>
	<title>Art | {site.title}</title>
	<meta name="description" content="Generative art by {site.person}." />
</svelte:head>

<h1 class="page-title">Art</h1>
<p class="page-lede">Generative art.</p>

<p class="links">
	<a class="btn btn-primary" href="{base}/sketches/voronoi/index.html">Run the Voronoi sketch</a>
	<a
		class="btn"
		href="https://chalkdustmagazine.com/regulars/on-the-cover/on-the-cover-voronoi-diagrams-and-generative-art/"
		rel="noopener">Read about it in Chalkdust ↗</a
	>
</p>

<div class="grid">
	{#each pieces as piece, i}
		<a href="{base}/art/full/{piece}">
			<img
				src="{base}/art/thumb/{piece}"
				alt="Generative piece {i + 1}"
				width="480"
				height="480"
				loading="lazy"
			/>
		</a>
	{/each}
</div>

<style>
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-4);
		margin: 0 0 var(--space-8);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
		gap: var(--space-4);
	}
	.grid a {
		display: block;
		border: var(--stroke-frame) solid var(--ink);
		background: var(--bg-000);
	}
	.grid img {
		display: block;
		width: 100%;
		aspect-ratio: 1;
		object-fit: cover;
	}
</style>
