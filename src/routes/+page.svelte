<script>
	import { base } from '#lib/base.js';
	import { home, site } from '#lib/site.js';
	import PostList from '#lib/PostList.svelte';
	import Sketch from '#lib/Sketch.svelte';
	import { branches } from '#lib/sketches/branches.js';

	let { data } = $props();
</script>

<svelte:head>
	<title>{site.person} | {site.title}</title>
	<meta name="description" content={site.description} />
</svelte:head>

<!-- A live sketch grows across the full width behind the introduction, which sits on its own panel. -->
<section class="hero">
	<Sketch sketch={branches} options={{ seeds: 6, speed: 2 }} fill />
	<div class="intro">
		<div class="who">
			<img src="{base}/brand/drycreations-avatar.svg" alt="" width="112" height="112" />
			<h1>{site.person}</h1>
			<div class="rule"></div>
			{#each home.brief as line}<p class="typed">{line}</p>{/each}
		</div>
		<div class="bio">
			{#each home.bio as paragraph}<p>{paragraph}</p>{/each}
			<a class="more" href="{base}/about/">More about me →</a>
		</div>
	</div>
</section>

<h2 class="section-title">Recent posts</h2>
<PostList posts={data.recent} />
<p><a class="more" href="{base}/blog/">All posts →</a></p>

<style>
	/* Full-bleed band: it breaks out of the page column to the edges of the window. */
	.hero {
		position: relative;
		display: grid;
		place-items: center;
		min-height: 460px;
		margin-inline: calc(50% - 50vw);
		margin-top: calc(-1 * var(--space-8));
		padding: var(--space-8) var(--space-4);
		border-bottom: var(--stroke-frame) solid var(--ink);
		background: var(--bg-000);
	}
	.intro {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
		max-width: 50rem;
		padding: var(--space-6);
		border: var(--stroke-frame) solid var(--ink);
		background: var(--bg-100);
		box-shadow: var(--shadow-print);
	}
	.who {
		text-align: center;
		padding-right: var(--space-6);
		border-right: 2px solid var(--bg-000);
	}
	.who h1 {
		font-size: 24px;
		line-height: 1.1;
		margin-top: var(--space-3);
	}
	.who p {
		margin: 0;
	}
	.rule {
		width: 48px;
		height: 4px;
		margin: var(--space-3) auto;
		background: var(--violet);
		border: 1px solid var(--ink);
	}
	.bio {
		padding-left: var(--space-6);
	}
	.bio p {
		margin: 0 0 var(--space-4);
	}
	@media (max-width: 640px) {
		.intro {
			grid-template-columns: minmax(0, 1fr);
		}
		.who {
			padding: 0 0 var(--space-4);
			border-right: 0;
			border-bottom: 2px solid var(--bg-000);
		}
		.bio {
			padding: var(--space-4) 0 0;
		}
	}
</style>
