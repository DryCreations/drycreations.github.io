<script>
	// Template for every Markdown post (the default mdsvex template).
	import { onMount } from 'svelte';
	import { base } from '#lib/base.js';
	import { page } from '$app/state';
	import { site } from '#lib/site.js';
	import { formatDate } from '#lib/date.js';
	import Sketch from '#lib/Sketch.svelte';
	import { sketches } from '#lib/sketches/index.js';

	// mdsvex passes each frontmatter field as a prop, and the page body as `children`.
	let {
		children,
		title,
		date,
		author = site.person,
		categories = [],
		excerpt = '',
		image = '',
		imageAlt = '',
		imageWidth = undefined,
		imageHeight = undefined,
		original = '',
		also = '',
		sketch = ''
	} = $props();

	// Reading time and neighbours come from src/routes/blog/+layout.server.js.
	const { minutes, newer, older } = $derived(page.data);

	// Contents list for long posts. It lives in a side column that is always reserved,
	// so filling it in after load moves nothing.
	let body = $state();
	let headings = $state([]);
	onMount(() => {
		headings = [...body.querySelectorAll('h2')].map((h, i) => {
			h.id ||= `section-${i + 1}`;
			return { id: h.id, text: h.textContent };
		});
	});
</script>

<svelte:head>
	<title>{title} | {site.title}</title>
	<meta name="description" content={excerpt} />
	<meta property="og:title" content={title} />
	<meta property="og:type" content="article" />
	{#if image}<meta property="og:image" content={site.url + image} />{/if}
	{#if original}<link rel="canonical" href={original} />{/if}
</svelte:head>

<article class="post">
	<header>
		<p class="small muted">
			<time datetime={date}>{formatDate(date)}</time> · {author}{minutes
				? ` · ${minutes} min read`
				: ''}
		</p>
		<h1 class="page-title">{title}</h1>
		{#if excerpt}<p class="page-lede">{excerpt}</p>{/if}
		<div class="tags">
			{#each categories as category}
				<a class="tag" href="{base}/blog/?tag={encodeURIComponent(category)}">{category}</a>
			{/each}
		</div>
	</header>

	{#if image}
		<img
			class="cover"
			src={base + image}
			alt={imageAlt}
			width={imageWidth}
			height={imageHeight}
			fetchpriority="high"
		/>
	{/if}

	{#if !image && sketches[sketch]}
		<div class="banner"><Sketch sketch={sketches[sketch]} height={220} /></div>
	{/if}

	<div class="columns">
		<div class="prose" bind:this={body}>
			{@render children?.()}
		</div>
		<nav class="contents" aria-label="In this post">
			{#if headings.length >= 3}
				<p class="label">In this post</p>
				<ol>
					{#each headings as heading}<li><a href="#{heading.id}">{heading.text}</a></li>{/each}
				</ol>
			{/if}
		</nav>
	</div>

	{#if original || also}
		<p class="small muted">
			{original ? 'First posted at' : 'Also at'}
			<a href={original || also} rel="noopener">{new URL(original || also).hostname}</a>.
		</p>
	{/if}

	<nav class="neighbours" aria-label="More posts">
		{#if older}<a href={base + older.href}><span class="label">← Older</span>{older.title}</a>{/if}
		{#if newer}
			<a class="newer" href={base + newer.href}><span class="label">Newer →</span>{newer.title}</a>
		{/if}
	</nav>
	<p><a class="more" href="{base}/blog/">All posts</a></p>
</article>
