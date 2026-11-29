<script>
	import { base } from '$app/paths';
	import { projects, site } from '$lib/site.js';

	const link = (href) => (href.startsWith('/') ? base + href : href);
	// Groups appear in the order their kind first shows up in the list.
	const kinds = [...new Set(projects.map((p) => p.kind))];
</script>

<svelte:head>
	<title>Projects | {site.title}</title>
	<meta name="description" content="Games, tools and sketches by {site.person}." />
</svelte:head>

<h1 class="page-title">Projects</h1>

{#each kinds as kind}
	<h2 class="section-title">{kind}</h2>
	<div class="grid">
		{#each projects.filter((p) => p.kind === kind) as project}
			<article>
				{#if project.cover}
					<img src={base + project.cover.src} alt="" width="960" height={project.cover.height} />
				{/if}
				<div class="body">
					{#if project.status}<span class="tag">{project.status}</span>{/if}
					<h3>{project.title}</h3>
					<p>{project.blurb}</p>
					{#if project.href}
						<a class="more" href={link(project.href)} rel="noopener">{project.cta} →</a>
					{/if}
				</div>
			</article>
		{/each}
	</div>
{/each}

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
		gap: var(--space-6);
	}
	article {
		border: var(--stroke-frame) solid var(--ink);
		background: var(--bg-200);
	}
	article img {
		display: block;
		width: 100%;
		border-bottom: var(--stroke-frame) solid var(--ink);
	}
	.body {
		display: grid;
		gap: var(--space-3);
		justify-items: start;
		padding: var(--space-4);
	}
	h3 {
		font-size: 24px;
		line-height: 1.1;
	}
	p {
		margin: 0;
	}
</style>
