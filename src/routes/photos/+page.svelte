<script>
	import { site } from '#lib/site.js';

	// Any image dropped into src/lib/photos shows up here, listed by file name, last first.
	const files = import.meta.glob('/src/lib/photos/*.{jpg,jpeg,png,webp,avif}', {
		eager: true,
		query: '?url',
		import: 'default'
	});
	const photos = Object.entries(files)
		.sort(([a], [b]) => b.localeCompare(a))
		.map(([path, url]) => ({
			url,
			name: path
				.split('/')
				.pop()
				.replace(/\.\w+$/, '')
		}));
</script>

<svelte:head>
	<title>Photos | {site.title}</title>
	<meta name="description" content="Photography by {site.person}." />
</svelte:head>

<h1 class="page-title">Photos</h1>

{#if photos.length}
	<div class="grid">
		{#each photos as photo}
			<a href={photo.url}><img src={photo.url} alt={photo.name} loading="lazy" /></a>
		{/each}
	</div>
{:else}
	<p class="page-lede">Nothing here yet.</p>
{/if}

<style>
	.grid {
		columns: 3 240px;
		column-gap: var(--space-4);
		margin-top: var(--space-8);
	}
	.grid a {
		display: block;
		margin-bottom: var(--space-4);
		border: var(--stroke-frame) solid var(--ink);
		break-inside: avoid;
	}
	.grid img {
		display: block;
		width: 100%;
	}
</style>
