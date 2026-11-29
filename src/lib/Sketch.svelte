<script>
	// Runs a p5 sketch in a box of fixed size. p5 is only downloaded in the browser, and only when
	// motion is welcome. The sketch restarts when the theme changes so it picks up the new colours.
	import { theme } from '$lib/theme.svelte.js';

	let { sketch, options = {}, height = 180, fill = false } = $props();
	let el;

	$effect(() => {
		if (!theme.value || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let instance;
		let gone = false;
		import('p5').then(({ default: P5 }) => {
			if (!gone) instance = new P5((p) => sketch(p, el, options), el);
		});
		return () => {
			gone = true;
			instance?.remove();
		};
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
