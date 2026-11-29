<script>
	// Runs a p5 sketch in a strip. p5 is only downloaded in the browser, and only when motion is welcome.
	import { onMount } from 'svelte';
	import { branches } from '$lib/sketches/branches.js';

	let { sketch = branches, height = 180 } = $props();
	let el;

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let instance;
		let gone = false;
		import('p5').then(({ default: P5 }) => {
			if (!gone) instance = new P5((p) => sketch(p, el), el);
		});
		return () => {
			gone = true;
			instance?.remove();
		};
	});
</script>

<div bind:this={el} style:height="{height}px" aria-hidden="true"></div>

<style>
	div {
		overflow: hidden;
		border-top: var(--stroke-frame) solid var(--ink);
	}
	div :global(canvas) {
		display: block;
	}
</style>
