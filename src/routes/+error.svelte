<script>
	import { base } from '#lib/base.js';
	import { page } from '$app/state';
</script>

<svelte:head><title>{page.status} | DryCreations</title></svelte:head>

<h1 class="page-title">{page.status}</h1>
<p class="page-lede">{page.status === 404 ? "That page isn't here." : page.error?.message}</p>
<a class="btn" href="{base}/">Back home</a>
