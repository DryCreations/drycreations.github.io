<script>
	// A p5 sketch inside a post. Same idea and props as the P5Canvas from the old svelte-kit-blog:
	//   <P5Canvas id="circle" sketch={(p5) => { p5.setup = ...; p5.draw = ... }} />
	// `ratio` (width / height) reserves the space before p5 loads, so the page doesn't jump.
	import { onMount } from 'svelte';

	let { id, sketch, ratio = 1 } = $props();

	onMount(() => {
		let instance;
		let gone = false;
		import('p5').then(({ default: P5 }) => {
			if (!gone) instance = new P5(sketch, id);
		});
		return () => {
			gone = true;
			instance?.remove();
		};
	});
</script>

<div {id} class="widget" style:aspect-ratio={ratio}></div>

<style>
	div {
		max-width: 400px;
		margin: var(--space-4) 0;
		border: var(--stroke-frame) solid var(--ink);
		background: var(--bg-000);
	}
	div :global(canvas) {
		display: block;
		width: 100% !important;
		height: auto !important;
	}
</style>
