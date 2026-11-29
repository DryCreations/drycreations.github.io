// Stacked wave lines, drawn one at a time from the top. Lines lower down wander further.
// After the last line it clears and starts again.

export function waves(s) {
	const { ctx, random, noise } = s;
	const ink = s.color('--ink-muted');
	const accent = s.color('--violet-text');
	const ground = s.color('--bg-000');
	const gap = 9;
	let y, seed;

	function restart() {
		ctx.fillStyle = ground;
		ctx.fillRect(0, 0, s.width, s.height);
		seed = random(1000);
		y = gap;
	}
	restart();

	return {
		fps: 12,
		draw() {
			if (y > s.height) return restart();
			const depth = y / s.height;
			ctx.strokeStyle = random() < 0.1 ? accent : ink;
			ctx.lineWidth = 1.5;
			ctx.beginPath();
			for (let x = -10; x <= s.width + 10; x += 10) {
				ctx.lineTo(x, y + (noise(seed + x * 0.012, y * 0.04) - 0.5) * 60 * depth);
			}
			ctx.stroke();
			y += gap;
		}
	};
}
