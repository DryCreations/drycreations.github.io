// A very small sketch runner on the plain canvas API, so the site's own background sketches
// don't need p5 (which is about 1 MB). Posts that want p5 use the widgets instead.
//
// A sketch is a function (s, options) that sets itself up and returns { fps, draw }.
// `s` gives it: ctx (2D context), width, height, random(a, b), noise(x, y), color(cssVariable).
// draw() runs `fps` times a second while the sketch is on screen; return false to stop for good.

function noise(x, y) {
	// Value noise: random values on a grid, smoothly blended. Enough for drifting lines.
	const hash = (i, j) => {
		const n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
		return n - Math.floor(n);
	};
	const xi = Math.floor(x);
	const yi = Math.floor(y);
	const fade = (t) => t * t * (3 - 2 * t);
	const u = fade(x - xi);
	const v = fade(y - yi);
	const top = hash(xi, yi) * (1 - u) + hash(xi + 1, yi) * u;
	const bottom = hash(xi, yi + 1) * (1 - u) + hash(xi + 1, yi + 1) * u;
	return top * (1 - v) + bottom * v;
}

export function run(el, sketch, options = {}) {
	const canvas = document.createElement('canvas');
	const ctx = canvas.getContext('2d');
	const css = getComputedStyle(el);
	const s = {
		ctx,
		width: 0,
		height: 0,
		noise,
		random: (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a)),
		color: (name) => css.getPropertyValue(name).trim()
	};
	let state;
	let frame;
	let last = 0;
	let visible = true;
	let done = false;

	function start() {
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		s.width = el.clientWidth;
		s.height = el.clientHeight;
		canvas.width = s.width * dpr;
		canvas.height = s.height * dpr;
		canvas.style.width = `${s.width}px`;
		canvas.style.height = `${s.height}px`;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		done = false;
		state = sketch(s, options);
	}

	function tick(time) {
		frame = requestAnimationFrame(tick);
		if (done || !visible || time - last < 1000 / state.fps) return;
		last = time;
		if (state.draw() === false) done = true;
	}

	el.appendChild(canvas);
	start();
	frame = requestAnimationFrame(tick);

	// Start over when the box changes size; rest while it is off screen.
	const resize = new ResizeObserver(() => {
		if (el.clientWidth !== s.width || el.clientHeight !== s.height) start();
	});
	const watch = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
	resize.observe(el);
	watch.observe(el);

	return () => {
		cancelAnimationFrame(frame);
		resize.disconnect();
		watch.disconnect();
		canvas.remove();
	};
}
