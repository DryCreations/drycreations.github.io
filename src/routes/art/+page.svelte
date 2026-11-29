<script>
	import { base } from '#lib/base.js';
	import { site } from '#lib/site.js';
	import { art } from '#lib/art.js';

	const pieces = art.map((piece, i) => ({
		...piece,
		number: String(i + 1).padStart(2, '0'),
		name: piece.title ?? 'Untitled'
	}));

	// The viewer is a native <dialog>: Escape closes it, arrow keys move through the pieces.
	let dialog;
	let index = $state(0);
	const current = $derived(pieces[index]);

	function open(event, i) {
		event.preventDefault(); // without JavaScript the link still opens the full image
		index = i;
		dialog.showModal();
	}
	const step = (by) => (index = (index + by + pieces.length) % pieces.length);
	function keys(event) {
		if (event.key === 'ArrowRight') step(1);
		if (event.key === 'ArrowLeft') step(-1);
	}
</script>

<svelte:head>
	<title>Art | {site.title}</title>
	<meta name="description" content="Generative art by {site.person}." />
</svelte:head>

<h1 class="page-title">Art</h1>
<p class="page-lede">Generative art.</p>

<div class="grid">
	{#each pieces as piece, i}
		<a href="{base}/art/full/{piece.file}" onclick={(e) => open(e, i)}>
			<img
				src="{base}/art/thumb/{piece.file}"
				alt="{piece.name}, number {piece.number}"
				width="480"
				height="480"
				loading={i < 8 ? 'eager' : 'lazy'}
			/>
		</a>
	{/each}
</div>

<dialog bind:this={dialog} onkeydown={keys} aria-label="Artwork viewer">
	<img src="{base}/art/full/{current.file}" alt="{current.name}, number {current.number}" />
	<div class="caption">
		<p>
			<span class="label">{current.name}</span>
			<span class="small muted">No. {current.number}{current.year ? ` · ${current.year}` : ''}</span
			>
			{#if current.note}<br />{current.note}{/if}
			{#if current.post}<br /><a href={base + current.post}>Read about it</a>{/if}
		</p>
		<div class="controls">
			<button class="btn" onclick={() => step(-1)} aria-label="Previous piece">←</button>
			<button class="btn" onclick={() => step(1)} aria-label="Next piece">→</button>
			<button class="btn" onclick={() => dialog.close()}>Close</button>
		</div>
	</div>
</dialog>

<style>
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
	.grid a:hover {
		box-shadow: var(--shadow-print);
	}
	.grid img {
		display: block;
		width: 100%;
		aspect-ratio: 1;
		object-fit: cover;
	}
	dialog {
		width: min(92vw, 60rem);
		max-height: 94vh;
		padding: var(--space-4);
		border: var(--stroke-frame) solid var(--ink);
		background: var(--bg-100);
		color: var(--ink);
	}
	dialog::backdrop {
		background: #15161c;
		opacity: 0.85;
	}
	dialog img {
		display: block;
		width: 100%;
		max-height: 72vh;
		object-fit: contain;
		background: var(--bg-000);
	}
	.caption {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-4);
		margin-top: var(--space-4);
	}
	.caption p {
		margin: 0;
	}
	.caption .label {
		margin-right: var(--space-2);
	}
	.controls {
		display: flex;
		gap: var(--space-2);
	}
</style>
