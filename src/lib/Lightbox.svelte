<script>
	// One viewer for every enlargeable image on the site: pictures in posts, post covers and project
	// screenshots. Clicking one opens it large in place, with next/previous through the page's
	// images, instead of leaving the page. Lives in the layout, so pages need nothing extra.
	import { afterNavigate } from '$app/navigation';

	// Only a post's own cover, pictures in its body and project screenshots. Not the cover on a
	// project card, which is a link to that project's page.
	const SELECTOR = 'main .prose img, main .post > .cover, main .shots img';
	let dialog;
	let images = $state([]);
	let index = $state(0);
	const current = $derived(images[index]);

	// The biggest version on offer: the link around a screenshot points at it; otherwise the image itself.
	const full = (img) => img.closest('a')?.href ?? img.currentSrc ?? img.src;

	function open(img) {
		index = images.findIndex((item) => item.el === img);
		dialog.showModal();
	}
	const step = (by) => (index = (index + by + images.length) % images.length);

	afterNavigate(() => {
		images = [...document.querySelectorAll(SELECTOR)].map((el) => ({
			el,
			src: full(el),
			alt: el.alt
		}));
		for (const { el } of images) {
			const target = el.closest('a') ?? el;
			if (target === el) {
				// a bare image becomes a button for keyboard and screen-reader users
				el.tabIndex = 0;
				el.setAttribute('role', 'button');
				el.setAttribute('aria-label', `View larger: ${el.alt || 'image'}`);
			}
			target.classList.add('zoomable');
			target.onclick = (event) => {
				event.preventDefault();
				open(el);
			};
			target.onkeydown = (event) => {
				if (target === el && (event.key === 'Enter' || event.key === ' ')) {
					event.preventDefault();
					open(el);
				}
			};
		}
	});

	function keys(event) {
		if (event.key === 'ArrowRight') step(1);
		if (event.key === 'ArrowLeft') step(-1);
	}
</script>

<dialog bind:this={dialog} onkeydown={keys} aria-label="Image viewer">
	{#if current}
		<img src={current.src} alt={current.alt} />
		<div class="caption">
			<p>{current.alt}</p>
			<div class="controls">
				{#if images.length > 1}
					<button class="btn" onclick={() => step(-1)} aria-label="Previous image">←</button>
					<button class="btn" onclick={() => step(1)} aria-label="Next image">→</button>
				{/if}
				<button class="btn" onclick={() => dialog.close()}>Close</button>
			</div>
		</div>
	{/if}
</dialog>
