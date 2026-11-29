// Branching growth: agents climb from the bottom edge, thin out and split.
// Hayden's sketch from the previous version of this site, changed only to draw inside a given
// element and to take its colours from the theme.

// `seeds` is how many stems start together and `speed` how many steps run per frame.
export function branches(p, el, { seeds = 1, speed = 1 } = {}) {
	const css = getComputedStyle(el);
	const ink = p.color(css.getPropertyValue('--violet-text').trim());
	const ground = p.color(css.getPropertyValue('--bg-000').trim());
	const targetFrameRate = 30;
	const maxRuntime = 60000;

	let agents = [];
	let maxAgents, initialSize, minSize, branchAngle, initialBranchProbability;
	let maxBranchLength, minBranchLength, iterations;
	let currentIteration = 0;
	let startTime;

	p.setup = function () {
		p.createCanvas(el.offsetWidth, el.offsetHeight);
		maxAgents = Math.floor(p.random(20, 40));
		initialSize = p.random(12, 24);
		minSize = p.random(0.1, 3);
		branchAngle = p.PI / p.random(8, 12);
		initialBranchProbability = p.random(0.002, 0.008);
		maxBranchLength = p.random(80, 150);
		minBranchLength = p.random(20, 40);
		iterations = Math.floor(p.random(5, 16));
		p.background(ground);
		p.frameRate(targetFrameRate);
		p.noStroke();
		startSimulation();
	};

	p.draw = function () {
		if (p.millis() - startTime > maxRuntime) return nextRound();
		for (let n = 0; n < speed; n++) grow();
	};

	function grow() {
		if (agents.length > maxAgents) agents.splice(maxAgents);

		for (let i = agents.length - 1; i >= 0; i--) {
			const agent = agents[i];
			const gone =
				agent.x < -50 || agent.x > p.width + 50 || agent.y < -50 || agent.size <= minSize;
			if (gone || p.random() < p.map(agents.length, 0, maxAgents, 0.00001, 0.0005)) {
				agents.splice(i, 1);
				continue;
			}
			agent.update();
			agent.show();
			if (
				agent.length > minBranchLength &&
				agent.branchProbability > 0.02 &&
				agents.length < maxAgents
			) {
				const variance = p.random(-p.PI / 16, p.PI / 16);
				agents.splice(i, 1);
				for (const angle of [
					agent.angle - branchAngle + variance,
					agent.angle + branchAngle + variance
				]) {
					// only branches that still point upward survive
					if (p.sin(angle) < 0.1) {
						agents.push(
							new Agent(
								agent.x,
								agent.y,
								angle,
								agent.size * p.random(0.7, 0.9),
								agent.branchProbability * 1.5,
								agent.maxLength * 0.95
							)
						);
					}
				}
			}
		}
		if (agents.length === 0) nextRound();
	}

	p.windowResized = function () {
		p.resizeCanvas(el.offsetWidth, el.offsetHeight);
		p.background(ground);
		currentIteration = 0;
		startSimulation();
	};

	function nextRound() {
		if (currentIteration >= iterations) return p.noLoop();
		// wash the last growth back toward the ground colour, then grow again
		ground.setAlpha(60);
		p.fill(ground);
		p.rect(0, 0, p.width, p.height);
		ground.setAlpha(255);
		currentIteration++;
		startSimulation();
	}

	function startSimulation() {
		startTime = p.millis();
		agents = Array.from(
			{ length: seeds },
			() =>
				new Agent(
					p.random(p.width),
					p.height + initialSize / 2,
					-p.PI / 2 + p.random(-p.PI / 3, p.PI / 3),
					initialSize,
					initialBranchProbability,
					maxBranchLength
				)
		);
		p.loop();
	}

	class Agent {
		constructor(x, y, angle, size, branchProbability, maxLength) {
			Object.assign(this, { x, y, angle, size, branchProbability, maxLength, length: 0 });
			this.step = p.random(0.1, 1);
			this.angleStep = p.random(-p.PI / 90, p.PI / 90);
			this.sizeMultiplier = p.random(0.998, 0.999);
		}

		update() {
			this.angle += this.angleStep * (0.5 + this.length / 200);
			let dy = p.sin(this.angle) * this.step;
			if (dy > 0) dy *= -0.5;
			this.x += p.cos(this.angle) * this.step;
			this.y += dy;
			this.size *= Math.pow(this.sizeMultiplier, 0.8);
			this.length += this.step;
			if (this.length > minBranchLength) this.branchProbability *= 1.03;
		}

		show() {
			ink.setAlpha(150);
			p.fill(ink);
			p.ellipse(this.x, this.y, this.size, this.size);
		}
	}
}
