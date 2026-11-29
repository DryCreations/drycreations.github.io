<script>
	// Runs one of the site's sketches (src/lib/sketches) in a box of fixed size.
	// It stays still for visitors who ask for reduced motion, and restarts when the theme
	// changes so it picks up the new colours.
	import { run } from '#lib/sketches/runtime.js';
	import { theme } from '#lib/theme.svelte.js';

	let { sketch, options = {}, height = 180, fill = false } = $props();
	let el;

	$effect(() => {
		if (!theme.value || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		return run(el, sketch, options);
	});
</script>

<div bind:this={el} class:fill style:height={fill ? null : `${height}px`} aria-hidden="true"></div>

<style>
	div {
		overflow: hidden;
	}
	.fill {
		position: absolute;
		inset: 0;
	}
	div :global(canvas) {
		display: block;
	}
</style>
