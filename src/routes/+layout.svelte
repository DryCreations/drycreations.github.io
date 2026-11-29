<script>
	import '../app.css';
	import Header from '#lib/Header.svelte';
	import Footer from '#lib/Footer.svelte';
	import Lightbox from '#lib/Lightbox.svelte';
	import { site } from '#lib/site.js';

	let { children } = $props();
</script>

<svelte:head>
	<meta property="og:site_name" content={site.title} />
	<meta property="og:image" content="{site.url}/brand/social-card.png" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<Header />
<main class="container">
	{@render children()}
</main>
<Footer />
<Lightbox />
