<script>
	// Turns the code blocks in a post into live editors, as the old svelte-kit-blog did with Klipse.
	// Put <LiveCode /> anywhere in the post and mark the blocks to run with one of these languages:
	//   ```eval-js   ```eval-python   ```eval-cpp   ```eval-brainfuck
	// Klipse is loaded from its own site, and only on posts that use this widget.
	import { onMount } from 'svelte';

	const src = 'https://storage.googleapis.com/app.klipse.tech/plugin_prod/js/klipse_plugin.min.js';

	onMount(() => {
		window.klipse_settings = {
			selector_eval_js: 'pre.language-eval-js',
			selector_eval_python_client: 'pre.language-eval-python',
			selector_eval_cpp: 'pre.language-eval-cpp',
			selector_brainfuck: 'pre.language-eval-brainfuck'
		};
		const script = document.createElement('script');
		script.src = src;
		script.defer = true;
		document.head.appendChild(script);
		return () => script.remove();
	});
</script>

<svelte:head>
	<link rel="stylesheet" href="https://storage.googleapis.com/app.klipse.tech/css/codemirror.css" />
</svelte:head>
