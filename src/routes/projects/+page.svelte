<script>
	import { base } from '#lib/base.js';
	import { site } from '#lib/site.js';

	let { data } = $props();
	// Groups appear in the order their kind first shows up (projects are sorted by `order`).
	const patterns = ['', 'pattern-lids', 'pattern-hatch'];
	const kinds = $derived([...new Set(data.projects.map((p) => p.kind))]);
</script>

<svelte:head>
	<title>Projects | {site.title}</title>
	<meta name="description" content="Games, tools and sketches by {site.person}." />
</svelte:head>

<h1 class="page-title">Projects</h1>

{#each kinds as kind}
	<h2 class="section-title">{kind}</h2>
	<div class="grid">
		{#each data.projects.filter((p) => p.kind === kind) as project}
			<a class="card" href={base + project.href}>
				{#if project.cover}
					<img
						class="cover"
						src={base + project.cover.src.replace('.webp', '-800.webp')}
						alt=""
						width={project.cover.width}
						height={project.cover.height}
					/>
				{:else}
					<!-- no image yet: one of the three brand patterns stands in, picked by position -->
					<span class="cover pattern {patterns[project.order % patterns.length]}"></span>
				{/if}
				<span class="body">
					{#if project.status}<span class="tag">{project.status}</span>{/if}
					<span class="title">{project.title}</span>
					<span>{project.blurb}</span>
				</span>
			</a>
		{/each}
	</div>
{/each}

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
		gap: var(--space-6);
	}
	.card {
		display: block;
		border: var(--stroke-frame) solid var(--ink);
		background: var(--bg-200);
		color: var(--ink);
		text-decoration: none;
	}
	.card:hover {
		box-shadow: var(--shadow-print);
	}
	.cover {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		border-bottom: var(--stroke-frame) solid var(--ink);
	}
	.body {
		display: grid;
		gap: var(--space-3);
		justify-items: start;
		padding: var(--space-4);
	}
	.title {
		font-family: var(--font-display);
		font-size: 24px;
		line-height: 1.1;
		text-transform: uppercase;
	}
</style>
