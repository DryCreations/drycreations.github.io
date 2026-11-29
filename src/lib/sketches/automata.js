// Elementary cellular automata, one row per frame. When the strip fills it starts over with
// another rule. A nod to the CellularAutomata Processing sketch from 2017.

const RULES = [30, 45, 73, 90, 105, 110, 150];

export function automata(s) {
	const { ctx, random } = s;
	const ink = s.color('--ink-muted');
	const accent = s.color('--violet-text');
	const ground = s.color('--bg-000');
	const size = 6;
	const columns = Math.ceil(s.width / size);
	let cells, rule, y;

	function restart() {
		ctx.fillStyle = ground;
		ctx.fillRect(0, 0, s.width, s.height);
		rule = RULES[Math.floor(random(RULES.length))];
		// rules 90 and 150 look best from a single seed; the others from noise
		cells = Array.from({ length: columns }, (_, i) =>
			rule === 90 || rule === 150 ? i === Math.floor(columns / 2) : random() < 0.5
		);
		y = 0;
	}
	restart();

	return {
		fps: 20,
		draw() {
			if (y >= s.height) restart();
			ctx.fillStyle = random() < 0.08 ? accent : ink; // the odd row comes out violet
			cells.forEach((alive, x) => alive && ctx.fillRect(x * size, y, size - 1, size - 1));
			cells = cells.map((_, i) => {
				const left = cells[(i + columns - 1) % columns];
				const right = cells[(i + 1) % columns];
				return Boolean((rule >> ((left << 2) | (cells[i] << 1) | right)) & 1);
			});
			y += size;
		}
	};
}
