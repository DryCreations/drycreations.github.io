// Stacked polygons: shapes pile up from the bottom edge and thin out toward the top.
// Hayden's second sketch from the previous version of this site, changed only to draw inside a
// given element and to take its colours from the theme.

export function polygons(p, el) {
	const css = getComputedStyle(el);
	const outline = css.getPropertyValue('--ink').trim();
	const fill = css.getPropertyValue('--bg-200').trim();
	const accent = css.getPropertyValue('--violet').trim();
	const shapeInterval = 30;
	const maxFrames = 30000;
	let nextShapeTime = 0;
	let currentY;

	p.setup = function () {
		p.createCanvas(el.offsetWidth, el.offsetHeight);
		nextShapeTime = 0;
		currentY = p.height - 16;
	};

	function drawPolygon(radius, npoints) {
		const angle = p.TWO_PI / npoints;
		p.beginShape();
		for (let a = 0; a < p.TWO_PI; a += angle) {
			p.vertex(p.cos(a) * radius, p.sin(a) * radius);
		}
		p.endShape(p.CLOSE);
	}

	p.draw = function () {
		if (p.millis() <= nextShapeTime) return;
		const radius = p.random(10, 26);
		const shapeMinY = radius * 2;
		if (currentY <= shapeMinY || p.frameCount >= maxFrames) return p.noLoop();

		p.drawingContext.shadowColor = 'rgba(0, 0, 0, 0.5)';
		p.drawingContext.shadowBlur = 6;
		p.drawingContext.shadowOffsetY = 2;

		p.push();
		p.translate(p.random(50, p.width - 50), currentY);
		p.rotate(p.random(p.TWO_PI));
		p.fill(p.random() < 0.15 ? accent : fill); // one in seven or so is violet
		p.stroke(outline);
		p.strokeWeight(3);
		drawPolygon(radius, Math.floor(p.random(3, 8)));
		p.pop();

		// shapes come slower and sit further apart the higher the pile gets
		const heightProgress = p.map(currentY, 0, p.height, 1, 0);
		nextShapeTime = p.millis() + shapeInterval * (1 + Math.pow(heightProgress, 3) * 5);
		const baseSpacing = p.map(currentY, p.height, 0, 15, 30);
		const spacing =
			baseSpacing *
			(0.3 + Math.pow(heightProgress, 3) * 2) *
			(0.5 + (p.frameCount / maxFrames) * 0.5);
		currentY = Math.max(currentY - spacing * 0.4, shapeMinY);
	};

	p.windowResized = function () {
		p.resizeCanvas(el.offsetWidth, el.offsetHeight);
		p.clear();
		p.setup();
		p.loop();
	};
}
