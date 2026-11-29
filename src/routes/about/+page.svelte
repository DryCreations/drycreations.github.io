<script>
	import { about, site } from '$lib/site.js';
</script>

<svelte:head>
	<title>About | {site.title}</title>
	<meta name="description" content={site.description} />
</svelte:head>

<h1 class="page-title">About</h1>

<div class="prose">
	{#each about as section}
		<h2>{section.title}</h2>
		{#each section.text as paragraph}<p>{paragraph}</p>{/each}
		{#if section.link}
			<p><a href={section.link.href} rel="noopener">{section.link.label} ↗</a></p>
		{/if}
	{/each}
</div>
