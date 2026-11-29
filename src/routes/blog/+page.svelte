<script>
	import { site } from '$lib/site.js';
	import PostList from '$lib/PostList.svelte';

	let { data } = $props();
	const posts = $derived(data.posts);

	// Newest year first, posts already sorted newest first.
	const years = $derived([...new Set(posts.map((p) => p.date.slice(0, 4)))]);
</script>

<svelte:head>
	<title>Blog | {site.title}</title>
	<meta name="description" content="Posts by {site.person}." />
</svelte:head>

<h1 class="page-title">Blog</h1>

{#each years as year}
	<h2 class="section-title">{year}</h2>
	<PostList posts={posts.filter((p) => p.date.startsWith(year))} />
{/each}
