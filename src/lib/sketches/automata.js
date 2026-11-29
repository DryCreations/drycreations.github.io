// Elementary cellular automata, one row per frame. When the strip fills it starts over with
// another rule. A nod to the CellularAutomata Processing sketch from 2017.

const RULES = [30, 45, 73, 90, 105, 110, 150];

export function automata(p, el) {
	const css = getComputedStyle(el);
	const ink = css.getPropertyValue('--ink-muted').trim();
	const accent = css.getPropertyValue('--violet-text').trim();
	const ground = css.getPropertyValue('--bg-000').trim();
	const size = 6;
	let cells, rule, y;

	function restart() {
		p.background(ground);
		rule = p.random(RULES);
		const columns = Math.ceil(p.width / size);
		// rules 90 and 150 look best from a single seed; the others from noise
		cells = Array.from({ length: columns }, (_, i) =>
			rule === 90 || rule === 150 ? i === Math.floor(columns / 2) : p.random() < 0.5
		);
		y = 0;
	}

	p.setup = function () {
		p.createCanvas(el.offsetWidth, el.offsetHeight);
		p.noStroke();
		p.frameRate(20);
		restart();
	};

	p.draw = function () {
		if (y >= p.height) restart();
		p.fill(p.random() < 0.08 ? accent : ink); // the odd row comes out violet
		cells.forEach((alive, x) => alive && p.rect(x * size, y, size - 1, size - 1));
		const n = cells.length;
		cells = cells.map((_, i) => {
			const pattern = (cells[(i + n - 1) % n] << 2) | (cells[i] << 1) | cells[(i + 1) % n];
			return Boolean((rule >> pattern) & 1);
		});
		y += size;
	};

	p.windowResized = function () {
		p.resizeCanvas(el.offsetWidth, el.offsetHeight);
		restart();
	};
}
