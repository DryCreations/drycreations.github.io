<script>
	import { base } from '$app/paths';
	import { home, site } from '$lib/site.js';
	import PostList from '$lib/PostList.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>{site.person} | {site.title}</title>
	<meta name="description" content={site.description} />
</svelte:head>

<!-- Same two-column introduction as the old svelte-kit-blog home page. -->
<section class="intro">
	<div class="who">
		<img src="{base}/brand/drycreations-avatar.svg" alt="" width="128" height="128" />
		<h1>{site.person}</h1>
		<div class="rule"></div>
		{#each home.brief as line}<p class="typed">{line}</p>{/each}
	</div>
	<div class="bio">
		{#each home.bio as paragraph}<p>{paragraph}</p>{/each}
		<a class="more" href="{base}/about/">More about me →</a>
	</div>
</section>

<h2 class="section-title">Recent posts</h2>
<PostList posts={data.recent} />
<p><a class="more" href="{base}/blog/">All posts →</a></p>

<style>
	.intro {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
		max-width: 52rem;
		margin: var(--space-8) auto 0;
	}
	.who {
		text-align: center;
		padding: var(--space-6) var(--space-8) var(--space-6) 0;
		border-right: 2px solid var(--bg-000);
	}
	.who h1 {
		font-size: 24px;
		line-height: 1.1;
		margin-top: var(--space-4);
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
		padding: var(--space-6) 0 var(--space-6) var(--space-8);
	}
	.bio p {
		margin: 0 0 var(--space-4);
	}
	@media (max-width: 640px) {
		.intro {
			grid-template-columns: minmax(0, 1fr);
		}
		.who {
			padding: 0 0 var(--space-6);
			border-right: 0;
			border-bottom: 2px solid var(--bg-000);
		}
		.bio {
			padding: var(--space-6) 0 0;
		}
	}
</style>
