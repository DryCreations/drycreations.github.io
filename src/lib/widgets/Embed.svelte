<script>
	// Embeds a standalone page (a sketch, a tool, a game build) inside a post:
	//   <Embed src="/sketches/voronoi/index.html" title="Voronoi diagram generator" ratio={4 / 3} />
	// Nothing loads until the reader presses the button, so posts stay fast.
	import { base } from '#lib/base.js';

	let { src, title, ratio = 16 / 9 } = $props();
	let open = $state(false);
	const url = $derived(src.startsWith('/') ? base + src : src);
</script>

<div class="widget" style:aspect-ratio={ratio}>
	{#if open}
		<iframe src={url} {title} loading="lazy" allowfullscreen></iframe>
	{:else}
		<button class="btn btn-primary" onclick={() => (open = true)}>Run: {title}</button>
	{/if}
</div>

<style>
	div {
		display: grid;
		place-items: center;
		margin: var(--space-4) 0;
		border: var(--stroke-frame) solid var(--ink);
		background: var(--bg-000);
	}
	iframe {
		width: 100%;
		height: 100%;
		border: 0;
	}
</style>
