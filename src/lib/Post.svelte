<script>
	// Layout for every Markdown post. mdsvex passes the frontmatter in as props,
	// which is why this file uses `export let` and <slot /> instead of runes.
	import { base } from '$app/paths';
	import { site } from '$lib/site.js';
	import { formatDate } from '$lib/date.js';

	export let title;
	export let date;
	export let author = site.person;
	export let categories = [];
	export let excerpt = '';
	export let image = '';
	export let imageAlt = '';
	export let imageWidth = undefined;
	export let imageHeight = undefined;
	export let original = '';
</script>

<svelte:head>
	<title>{title} | {site.title}</title>
	<meta name="description" content={excerpt} />
	<meta property="og:title" content={title} />
	<meta property="og:type" content="article" />
	{#if image}<meta property="og:image" content={site.url + image} />{/if}
</svelte:head>

<article class="post">
	<header>
		<p class="small muted"><time datetime={date}>{formatDate(date)}</time> · {author}</p>
		<h1 class="page-title">{title}</h1>
		{#if excerpt}<p class="page-lede">{excerpt}</p>{/if}
		<div class="tags">
			{#each categories as category}<span class="tag">{category}</span>{/each}
		</div>
	</header>

	{#if image}
		<img class="cover" src={base + image} alt={imageAlt} width={imageWidth} height={imageHeight} />
	{/if}

	<div class="prose">
		<slot />
	</div>

	{#if original}
		<p class="small muted">
			First posted at <a href={original} rel="noopener">{new URL(original).hostname}</a>.
		</p>
	{/if}
	<p><a class="more" href="{base}/blog/">← All posts</a></p>
</article>
