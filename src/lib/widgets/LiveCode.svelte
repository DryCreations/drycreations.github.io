<script>
	// Makes code blocks in a post editable and runnable. Put <LiveCode /> anywhere in the post and
	// mark the blocks with one of these languages:
	//   ```eval-js   ```eval-python   ```eval-cpp   ```eval-brainfuck
	//
	// Nothing runs until the reader presses Run. Code runs in a Web Worker, away from the page, and
	// is stopped after ten seconds. Python (Skulpt) and C++ (JSCPP) interpreters are fetched from
	// jsDelivr the first time one of those blocks is run.
	import { onMount } from 'svelte';

	const LABELS = { js: 'JavaScript', python: 'Python', cpp: 'C++', brainfuck: 'Brainfuck' };
	const LIMIT = 10000;

	// The worker's source. It is built from this text so it can run from any page.
	const worker = `
		const libs = {
			python: ['https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js',
				'https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js'],
			cpp: ['https://cdn.jsdelivr.net/npm/JSCPP@2.0.6/dist/JSCPP.es5.min.js']
		};
		const show = (v) => (typeof v === 'string' ? v : JSON.stringify(v, null, 2) ?? String(v));
		const run = {
			js(code, print) {
				const log = (...args) => { print(args.map(show).join(' ') + '\\n'); };
				self.console = { log, info: log, warn: log, error: log, table: log };
				const result = (0, eval)(code);
				if (result !== undefined) print(show(result) + '\\n');
			},
			async python(code, print) {
				Sk.configure({
					output: print,
					read: (file) => {
						if (!Sk.builtinFiles?.files[file]) throw new Error('File not found: ' + file);
						return Sk.builtinFiles.files[file];
					}
				});
				await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, code, true));
			},
			cpp(code, print) {
				const exit = JSCPP.run(code, '', { stdio: { write: print } });
				print('\\nexit code: ' + exit + '\\n');
			},
			brainfuck(code, print) {
				const tape = new Uint8Array(30000);
				let cell = 0;
				for (let i = 0; i < code.length; i++) {
					const c = code[i];
					if (c === '>') cell++;
					else if (c === '<') cell--;
					else if (c === '+') tape[cell]++;
					else if (c === '-') tape[cell]--;
					else if (c === '.') print(String.fromCharCode(tape[cell]));
					else if (c === '[' && !tape[cell]) {
						for (let depth = 1; depth; ) { i++; if (code[i] === '[') depth++; if (code[i] === ']') depth--; }
					} else if (c === ']' && tape[cell]) {
						for (let depth = 1; depth; ) { i--; if (code[i] === ']') depth++; if (code[i] === '[') depth--; }
					}
				}
			}
		};
		self.onmessage = async ({ data: { lang, code } }) => {
			let out = '';
			try {
				if (libs[lang]) importScripts(...libs[lang]);
				await run[lang](code, (text) => (out += text));
			} catch (error) {
				out += (out && !out.endsWith('\\n') ? '\\n' : '') + String(error);
			}
			self.postMessage(out);
		};
	`;

	function execute(lang, code) {
		return new Promise((resolve) => {
			const url = URL.createObjectURL(new Blob([worker], { type: 'text/javascript' }));
			const job = new Worker(url);
			const finish = (text) => {
				clearTimeout(timer);
				job.terminate();
				URL.revokeObjectURL(url);
				resolve(text);
			};
			const timer = setTimeout(() => finish('Stopped after ten seconds.'), LIMIT);
			job.onmessage = ({ data }) => finish(data || '(no output)');
			job.onerror = (event) => finish(event.message || 'Could not run this code.');
			job.postMessage({ lang, code });
		});
	}

	onMount(() => {
		const made = [];
		for (const pre of document.querySelectorAll('pre[class*="language-eval-"]')) {
			const lang = [...pre.classList]
				.find((name) => name.startsWith('language-eval-'))
				.replace('language-eval-', '');
			if (!LABELS[lang]) continue;

			const box = document.createElement('div');
			box.className = 'livecode';
			const editor = document.createElement('textarea');
			editor.value = pre.textContent.replace(/\n$/, '');
			editor.rows = editor.value.split('\n').length;
			editor.spellcheck = false;
			editor.setAttribute('aria-label', `${LABELS[lang]} code, editable`);
			const bar = document.createElement('div');
			bar.className = 'livecode-bar';
			const name = document.createElement('span');
			name.className = 'label';
			name.textContent = LABELS[lang];
			const button = document.createElement('button');
			button.className = 'btn';
			button.textContent = 'Run';
			const output = document.createElement('pre');
			output.className = 'livecode-output';
			output.setAttribute('aria-live', 'polite');
			output.hidden = true;

			button.addEventListener('click', async () => {
				button.disabled = true;
				button.textContent = 'Running';
				output.hidden = false;
				output.textContent = '';
				output.textContent = await execute(lang, editor.value);
				button.disabled = false;
				button.textContent = 'Run';
			});
			editor.addEventListener('input', () => (editor.rows = editor.value.split('\n').length));

			bar.append(name, button);
			box.append(bar, editor, output);
			pre.hidden = true;
			pre.after(box);
			made.push([pre, box]);
		}
		return () => {
			for (const [pre, box] of made) {
				box.remove();
				pre.hidden = false;
			}
		};
	});
</script>
