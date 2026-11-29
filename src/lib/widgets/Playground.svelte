<script>
	// A p5 sketch with on-screen controls, for posts and project pages.
	//
	//   <Playground
	//     title="circles"
	//     controls={{
	//       count: { label: 'Count', min: 1, max: 200, step: 1, value: 40 },
	//       wobble: { label: 'Wobble', min: 0, max: 1, step: 0.01, value: 0.3 },
	//       fill: { label: 'Fill', type: 'checkbox', value: true },
	//       colour: { label: 'Colour', type: 'color', value: '#c29cf8' }
	//     }}
	//     sketch={(p, params) => {
	//       p.setup = () => p.createCanvas(600, 400);
	//       p.draw = () => { /* read params.count, params.wobble ... every frame */ };
	//     }}
	//   />
	//
	// Each control becomes a slider, checkbox or colour picker. `params` always holds the current
	// values. Restart runs the sketch again from setup; Save downloads the canvas as a PNG.
	import { onMount } from 'svelte';

	let { sketch, controls = {}, title = 'sketch', ratio = 3 / 2 } = $props();
	const uid = $props.id();
	// Starting values are read once; the sliders own them from then on.
	// svelte-ignore state_referenced_locally
	const params = $state(Object.fromEntries(Object.entries(controls).map(([k, c]) => [k, c.value])));
	let el;
	let instance;
	let P5;

	function restart() {
		instance?.remove();
		if (P5) instance = new P5((p) => sketch(p, params), el);
	}

	onMount(() => {
		let gone = false;
		import('p5').then((module) => {
			if (gone) return;
			P5 = module.default;
			restart();
		});
		return () => {
			gone = true;
			instance?.remove();
		};
	});
</script>

<figure class="widget">
	<div class="canvas" bind:this={el} style:aspect-ratio={ratio}></div>
	<div class="panel">
		{#each Object.entries(controls) as [key, control]}
			<label for="{uid}-{key}">{control.label ?? key}</label>
			{#if control.type === 'checkbox'}
				<input id="{uid}-{key}" type="checkbox" bind:checked={params[key]} />
				<span></span>
			{:else if control.type === 'color'}
				<input id="{uid}-{key}" type="color" bind:value={params[key]} />
				<span></span>
			{:else}
				<input
					id="{uid}-{key}"
					type="range"
					min={control.min}
					max={control.max}
					step={control.step ?? 1}
					bind:value={params[key]}
				/>
				<output for="{uid}-{key}">{params[key]}</output>
			{/if}
		{/each}
		<div class="buttons">
			<button class="btn" onclick={restart}>Restart</button>
			<button class="btn" onclick={() => instance?.saveCanvas(title, 'png')}>Save PNG</button>
		</div>
	</div>
</figure>

<style>
	figure {
		margin: var(--space-6) 0;
		border: var(--stroke-frame) solid var(--ink);
		background: var(--bg-200);
	}
	.canvas {
		background: var(--bg-000);
		border-bottom: var(--stroke-frame) solid var(--ink);
	}
	.canvas :global(canvas) {
		display: block;
		width: 100% !important;
		height: 100% !important;
	}
	.panel {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) 4ch;
		align-items: center;
		gap: var(--space-2) var(--space-3);
		padding: var(--space-4);
	}
	label {
		font-family: var(--font-typewriter);
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}
	input[type='range'] {
		width: 100%;
		accent-color: var(--violet-text);
	}
	input[type='checkbox'],
	input[type='color'] {
		justify-self: start;
		accent-color: var(--violet-text);
	}
	output {
		font-variant-numeric: tabular-nums;
		text-align: right;
	}
	.buttons {
		grid-column: 1 / -1;
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
		margin-top: var(--space-2);
	}
</style>
