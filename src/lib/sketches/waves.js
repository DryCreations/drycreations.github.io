// Stacked wave lines, drawn one at a time from the top. Each line is the one above it,
// pushed around a little more by noise. After the last line it clears and starts again.

export function waves(p, el) {
	const css = getComputedStyle(el);
	const ink = css.getPropertyValue('--ink-muted').trim();
	const accent = css.getPropertyValue('--violet-text').trim();
	const ground = css.getPropertyValue('--bg-000').trim();
	const gap = 9;
	let y, seed;

	function restart() {
		p.background(ground);
		seed = p.random(1000);
		y = gap;
	}

	p.setup = function () {
		p.createCanvas(el.offsetWidth, el.offsetHeight);
		p.noFill();
		p.frameRate(12);
		restart();
	};

	p.draw = function () {
		if (y > p.height) return restart();
		const depth = y / p.height; // lines lower down wander further
		p.stroke(p.random() < 0.1 ? accent : ink);
		p.strokeWeight(1.5);
		p.beginShape();
		for (let x = -10; x <= p.width + 10; x += 10) {
			const lift = (p.noise(seed + x * 0.006, y * 0.02) - 0.5) * 60 * depth;
			p.vertex(x, y + lift);
		}
		p.endShape();
		y += gap;
	};

	p.windowResized = function () {
		p.resizeCanvas(el.offsetWidth, el.offsetHeight);
		restart();
	};
}
