<script>
	// The blog index: an archive tree and tags on the side, a page of posts beside it.
	// Everything filters in the browser; the full list is small.
	import { afterNavigate } from '$app/navigation';
	import { site } from '#lib/site.js';
	import PostList from '#lib/PostList.svelte';

	const PER_PAGE = 6;
	const MONTHS = [
		'January',
		'February',
		'March',
		'April',
		'May',
		'June',
		'July',
		'August',
		'September',
		'October',
		'November',
		'December'
	];

	let { data } = $props();
	let query = $state('');
	let tag = $state('');
	let period = $state(''); // '' for everything, '2026' for a year, '2026-11' for a month
	let page = $state(1);
	let filtersOpen = $state(false); // phones start with the archive and tags folded away

	// A tag link arrives as /blog/?tag=Name, also from a row on this page, which does not reload it.
	afterNavigate(() => {
		tag = new URLSearchParams(location.search).get('tag') ?? '';
		page = 1;
	});

	// The archive tree: years, newest first, each with its months and how many posts they hold.
	const tree = $derived.by(() => {
		const years = {};
		for (const post of data.posts) {
			const year = post.date.slice(0, 4);
			const month = post.date.slice(0, 7);
			years[year] ??= {};
			years[year][month] = (years[year][month] ?? 0) + 1;
		}
		return Object.keys(years)
			.sort()
			.reverse()
			.map((year) => {
				const months = Object.keys(years[year]).sort().reverse();
				return {
					year,
					count: months.reduce((sum, key) => sum + years[year][key], 0),
					months: months.map((key) => ({
						key,
						count: years[year][key],
						name: MONTHS[Number(key.slice(5)) - 1]
					}))
				};
			});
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
			return (
				p.date.startsWith(period) &&
				(!tag || p.categories?.includes(tag)) &&
				words.includes(query.trim().toLowerCase())
			);
		})
	);
	const pages = $derived(Math.max(1, Math.ceil(shown.length / PER_PAGE)));
	const visible = $derived(shown.slice((page - 1) * PER_PAGE, page * PER_PAGE));

	// Any change of filter goes back to the first page.
	function choose(change) {
		change();
		page = 1;
	}
	function turn(to) {
		page = to;
		document.getElementById('posts')?.scrollIntoView({ block: 'start' });
	}
</script>

<svelte:head>
	<title>Blog | {site.title}</title>
	<meta name="description" content="Posts by {site.person}." />
</svelte:head>

<h1 class="page-title">Blog</h1>

<div class="layout">
	<aside>
		<div class="group">
			<label class="label" for="search">Search</label>
			<input
				id="search"
				type="search"
				autocomplete="off"
				bind:value={query}
				oninput={() => (page = 1)}
			/>
		</div>

		<button
			class="btn toggle"
			aria-expanded={filtersOpen}
			onclick={() => (filtersOpen = !filtersOpen)}
		>
			{filtersOpen ? 'Hide archive and tags' : 'Archive and tags'}
		</button>

		<nav class="group extra" class:open={filtersOpen} aria-label="Archive">
			<p class="label">Archive</p>
			<button class="leaf" aria-pressed={period === ''} onclick={() => choose(() => (period = ''))}>
				All posts <span class="count">{data.posts.length}</span>
			</button>
			{#each tree as branch, i}
				<!-- a year shows its months when it is the newest or the one picked -->
				<button
					class="leaf"
					aria-pressed={period === branch.year}
					aria-expanded={i === 0 || period.startsWith(branch.year)}
					onclick={() => choose(() => (period = branch.year))}
				>
					{branch.year} <span class="count">{branch.count}</span>
				</button>
				{#if i === 0 || period.startsWith(branch.year)}
					{#each branch.months as month}
						<button
							class="leaf month"
							aria-pressed={period === month.key}
							onclick={() => choose(() => (period = month.key))}
						>
							{month.name} <span class="count">{month.count}</span>
						</button>
					{/each}
				{/if}
			{/each}
		</nav>

		<div class="group extra" class:open={filtersOpen}>
			<p class="label">Tags</p>
			<div class="tags" role="group" aria-label="Filter by tag">
				{#each tags as name}
					<button
						class="tag"
						class:tag-violet={tag === name}
						aria-pressed={tag === name}
						onclick={() => choose(() => (tag = tag === name ? '' : name))}
					>
						{name}
					</button>
				{/each}
			</div>
		</div>
	</aside>

	<section id="posts" aria-label="Posts">
		<p class="small muted status" aria-live="polite">
			{shown.length}
			{shown.length === 1 ? 'post' : 'posts'}{tag ? ` tagged ${tag}` : ''}{pages > 1
				? ` · page ${page} of ${pages}`
				: ''}
		</p>

		<PostList posts={visible} />

		{#if pages > 1}
			<nav class="pager" aria-label="Pages">
				<button class="btn" disabled={page === 1} onclick={() => turn(page - 1)}>← Newer</button>
				<span class="numbers">
					{#each Array.from({ length: pages }, (_, i) => i + 1) as number}
						<button
							class="btn"
							class:btn-primary={number === page}
							aria-current={number === page ? 'page' : undefined}
							aria-label="Page {number}"
							onclick={() => turn(number)}
						>
							{number}
						</button>
					{/each}
				</span>
				<button class="btn" disabled={page === pages} onclick={() => turn(page + 1)}>
					Older →
				</button>
			</nav>
		{/if}
	</section>
</div>

<style>
	.layout {
		display: grid;
		grid-template-columns: 15rem minmax(0, 1fr);
		gap: var(--space-8);
		align-items: start;
		margin-top: var(--space-6);
	}
	aside {
		display: grid;
		gap: var(--space-6);
		padding: var(--space-4);
		border: var(--stroke-frame) solid var(--ink);
		background: var(--bg-200);
	}
	.group {
		display: grid;
		gap: var(--space-2);
	}
	.group .label {
		margin: 0;
	}
	input {
		width: 100%;
		font: inherit;
		padding: var(--space-2) var(--space-3);
		border: 2px solid var(--ink);
		border-radius: 0;
		background: var(--bg-100);
		color: var(--ink);
	}

	/* The tree: a year opens to show its months, joined by a rule down the side. */
	.leaf {
		display: flex;
		justify-content: space-between;
		gap: var(--space-2);
		width: 100%;
		padding: var(--space-1) var(--space-2);
		border: 0;
		background: none;
		color: var(--ink);
		font: inherit;
		text-align: left;
		cursor: pointer;
	}
	.leaf:hover {
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	.leaf[aria-pressed='true'] {
		background: var(--violet);
		color: var(--on-violet);
	}
	.month {
		width: calc(100% - var(--space-4));
		margin-left: var(--space-4);
		border-left: 2px solid var(--ink-muted);
		font-size: 14px;
	}
	.count {
		color: var(--ink-muted);
		font-variant-numeric: tabular-nums;
	}
	.leaf[aria-pressed='true'] .count {
		color: var(--on-violet);
	}
	button.tag {
		cursor: pointer;
	}

	.status {
		margin: 0 0 var(--space-3);
	}
	section {
		scroll-margin-top: var(--space-4);
		min-width: 0;
	}
	.pager {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		margin-top: var(--space-6);
	}
	.numbers {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}
	.pager .btn {
		padding: 6px var(--space-3);
	}
	.pager .btn:disabled {
		opacity: 0.45;
		cursor: default;
	}

	.toggle {
		display: none;
	}
	@media (max-width: 760px) {
		.layout {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-4);
		}
		.toggle {
			display: inline-flex;
			justify-content: center;
		}
		.extra:not(.open) {
			display: none;
		}
	}
</style>
