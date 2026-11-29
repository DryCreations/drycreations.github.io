<script>
	import { onMount } from 'svelte';
	import { site } from '#lib/site.js';
	import PostList from '#lib/PostList.svelte';

	let { data } = $props();
	let query = $state('');
	let tag = $state('');

	// A tag link from a post arrives as /blog/?tag=Name.
	onMount(() => {
		tag = new URLSearchParams(location.search).get('tag') ?? '';
	});

	// Tags, most used first.
	const tags = $derived(
		Object.entries(
			data.posts
				.flatMap((p) => p.categories ?? [])
				.reduce((count, c) => ({ ...count, [c]: (count[c] ?? 0) + 1 }), {})
		)
			.sort((a, b) => b[1] - a[1])
			.map(([name]) => name)
	);
	const shown = $derived(
		data.posts.filter((p) => {
			const words = `${p.title} ${p.excerpt} ${(p.categories ?? []).join(' ')}`.toLowerCase();
			return (!tag || p.categories?.includes(tag)) && words.includes(query.trim().toLowerCase());
		})
	);
	const years = $derived([...new Set(shown.map((p) => p.date.slice(0, 4)))]);
</script>

<svelte:head>
	<title>Blog | {site.title}</title>
	<meta name="description" content="Posts by {site.person}." />
</svelte:head>

<h1 class="page-title">Blog</h1>

<div class="filters">
	<div class="search">
		<label class="label" for="search">Search</label>
		<input id="search" type="search" bind:value={query} autocomplete="off" />
	</div>
	<div class="tags" role="group" aria-label="Filter by tag">
		{#each tags as name}
			<button
				class="tag"
				class:tag-violet={tag === name}
				aria-pressed={tag === name}
				onclick={() => (tag = tag === name ? '' : name)}
			>
				{name}
			</button>
		{/each}
	</div>
</div>

<p class="small muted" aria-live="polite">
	{shown.length}
	{shown.length === 1 ? 'post' : 'posts'}{tag ? ` tagged ${tag}` : ''}
</p>

{#each years as year (year)}
	<h2 class="section-title">{year}</h2>
	<PostList posts={shown.filter((p) => p.date.startsWith(year))} />
{/each}

<style>
	.filters {
		display: grid;
		gap: var(--space-3);
		margin: var(--space-6) 0 var(--space-4);
	}
	.search {
		display: flex;
		align-items: center;
		gap: var(--space-3);
	}
	input {
		width: min(100%, 20rem);
		font: inherit;
		padding: var(--space-2) var(--space-3);
		border: var(--stroke-frame) solid var(--ink);
		border-radius: 0;
		background: var(--bg-200);
		color: var(--ink);
	}
	button.tag {
		cursor: pointer;
	}
</style>
