<script>
	import { base } from '$app/paths';
	import { projects, site } from '$lib/site.js';

	const link = (href) => (href.startsWith('/') ? base + href : href);
</script>

<svelte:head>
	<title>Projects | {site.title}</title>
	<meta name="description" content="Games, tools and sketches by {site.person}." />
</svelte:head>

<h1 class="page-title">Projects</h1>

<div class="grid">
	{#each projects as project, i}
		<article class:featured={i === 0}>
			<div class="tags">
				<span class="tag tag-violet">{project.kind}</span>
				{#if project.status}<span class="tag" class:tag-new={i === 0}>{project.status}</span>{/if}
			</div>
			<h2>{project.title}</h2>
			<p>{project.blurb}</p>
			{#if project.href}
				<a class="btn" class:btn-primary={i === 0} href={link(project.href)} rel="noopener"
					>{project.cta}</a
				>
			{/if}
		</article>
	{/each}
</div>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
		gap: var(--space-6);
		margin-top: var(--space-8);
	}
	article {
		display: grid;
		gap: var(--space-3);
		align-content: start;
		justify-items: start;
		padding: var(--space-4);
		border: var(--stroke-frame) solid var(--ink);
		background: var(--bg-200);
	}
	.featured {
		box-shadow: var(--shadow-print);
	}
	h2 {
		font-size: 24px;
		line-height: 1.1;
	}
	p {
		margin: 0;
	}
</style>
