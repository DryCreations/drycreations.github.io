// Stacked polygons: shapes pile up from the bottom edge and thin out toward the top.
// Hayden's second sketch from the previous version of this site, moved from p5 to the plain
// canvas and given the theme's colours.

export function polygons(s) {
	const { ctx, random } = s;
	const outline = s.color('--ink');
	const fill = s.color('--bg-200');
	const accent = s.color('--violet');
	let y = s.height - 16;
	let wait = 0;

	return {
		fps: 30,
		draw() {
			if (wait-- > 0) return;
			const radius = random(10, 26);
			if (y <= radius * 2) return false;

			const sides = Math.floor(random(3, 8));
			ctx.save();
			ctx.translate(random(50, s.width - 50), y);
			ctx.rotate(random(Math.PI * 2));
			ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
			ctx.shadowBlur = 6;
			ctx.shadowOffsetY = 2;
			ctx.beginPath();
			for (let i = 0; i < sides; i++) {
				const a = (i / sides) * Math.PI * 2;
				ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
			}
			ctx.closePath();
			ctx.fillStyle = random() < 0.15 ? accent : fill; // one in seven or so is violet
			ctx.fill();
			ctx.shadowColor = 'transparent';
			ctx.lineWidth = 3;
			ctx.strokeStyle = outline;
			ctx.stroke();
			ctx.restore();

			// shapes come slower and sit further apart the higher the pile gets
			const climbed = 1 - y / s.height;
			wait = 4 + Math.round(climbed ** 3 * 12);
			y -= (6 + 12 * climbed) * (0.3 + climbed ** 3 * 2);
		}
	};
}
