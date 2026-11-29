<script>
	// Layout for every project page (src/routes/projects/<name>/+page.md with `layout: project`).
	// Like Post.svelte, it takes the frontmatter as props, so it uses `export let` and <slot />.
	import { base } from '#lib/base.js';
	import { page } from '$app/state';
	import { site } from '#lib/site.js';
	import PostList from '#lib/PostList.svelte';

	export let title;
	export let kind = '';
	export let status = '';
	export let blurb = '';
	export let links = [];
	export let cover = undefined;
	export let shots = [];

	// Posts tagged with this project come from src/routes/projects/+layout.server.js.
	const { related = [] } = page.data;
	const link = (href) => (href.startsWith('/') ? base + href : href);
	const small = (src) => base + src.replace('.webp', '-800.webp');
</script>

<svelte:head>
	<title>{title} | {site.title}</title>
	<meta name="description" content={blurb} />
	<meta property="og:title" content={title} />
	{#if cover}<meta property="og:image" content={site.url + cover.src} />{/if}
</svelte:head>

<article class="project">
	<header>
		<div class="tags">
			{#if kind}<span class="tag tag-violet">{kind}</span>{/if}
			{#if status}<span class="tag">{status}</span>{/if}
		</div>
		<h1 class="page-title">{title}</h1>
		<p class="page-lede">{blurb}</p>
		{#if links.length}
			<p class="links">
				{#each links as item, i}
					<a class="btn" class:btn-primary={i === 0} href={link(item.href)} rel="noopener"
						>{item.label}</a
					>
				{/each}
			</p>
		{/if}
	</header>

	<div class="prose">
		<slot />
	</div>

	{#if shots.length}
		<div class="shots">
			{#each shots as shot, i}
				<a href={base + shot.src}>
					<img
						src={base + shot.src}
						srcset="{small(shot.src)} 800w, {base + shot.src} {shot.width}w"
						sizes="(min-width: 60rem) 30rem, 100vw"
						alt={shot.alt}
						width={shot.width}
						height={shot.height}
						loading={i < 2 ? 'eager' : 'lazy'}
					/>
				</a>
			{/each}
		</div>
	{/if}

	{#if related.length}
		<h2 class="section-title">Posts</h2>
		<PostList posts={related} />
	{/if}

	<p><a class="more" href="{base}/projects/">All projects</a></p>
</article>
