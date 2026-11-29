// Branching growth: agents climb from the bottom edge, thin out and split.
// Hayden's sketch from the previous version of this site, moved from p5 to the plain canvas and
// given the theme's colours. `seeds` is how many stems start together, `speed` how many steps
// run per frame.

export function branches(s, { seeds = 1, speed = 1 } = {}) {
	const { ctx, random } = s;
	const ink = s.color('--violet-text');
	const ground = s.color('--bg-000');
	const maxRuntime = 60000;

	const maxAgents = Math.floor(random(20, 40));
	const initialSize = random(12, 24);
	const minSize = random(0.1, 3);
	const branchAngle = Math.PI / random(8, 12);
	const initialBranchProbability = random(0.002, 0.008);
	const maxBranchLength = random(80, 150);
	const minBranchLength = random(20, 40);
	const iterations = Math.floor(random(5, 16));
	let agents = [];
	let round = 0;
	let startTime;

	function agent(x, y, angle, size, branchProbability, maxLength) {
		return {
			x,
			y,
			angle,
			size,
			branchProbability,
			maxLength,
			length: 0,
			step: random(0.1, 1),
			angleStep: random(-Math.PI / 90, Math.PI / 90),
			shrink: random(0.998, 0.999)
		};
	}

	function seed() {
		startTime = performance.now();
		agents = Array.from({ length: seeds }, () =>
			agent(
				random(s.width),
				s.height + initialSize / 2,
				-Math.PI / 2 + random(-Math.PI / 3, Math.PI / 3),
				initialSize,
				initialBranchProbability,
				maxBranchLength
			)
		);
	}

	function nextRound() {
		if (round >= iterations) return false;
		// wash the last growth back toward the ground colour, then grow again
		ctx.globalAlpha = 0.24;
		ctx.fillStyle = ground;
		ctx.fillRect(0, 0, s.width, s.height);
		round++;
		seed();
	}

	function grow() {
		if (agents.length > maxAgents) agents.length = maxAgents;
		ctx.globalAlpha = 0.6;
		ctx.fillStyle = ink;
		for (let i = agents.length - 1; i >= 0; i--) {
			const a = agents[i];
			const gone = a.x < -50 || a.x > s.width + 50 || a.y < -50 || a.size <= minSize;
			if (gone || random() < 0.00001 + (agents.length / maxAgents) * 0.0005) {
				agents.splice(i, 1);
				continue;
			}
			a.angle += a.angleStep * (0.5 + a.length / 200);
			let dy = Math.sin(a.angle) * a.step;
			if (dy > 0) dy *= -0.5;
			a.x += Math.cos(a.angle) * a.step;
			a.y += dy;
			a.size *= Math.pow(a.shrink, 0.8);
			a.length += a.step;
			if (a.length > minBranchLength) a.branchProbability *= 1.03;

			ctx.beginPath();
			ctx.arc(a.x, a.y, a.size / 2, 0, Math.PI * 2);
			ctx.fill();

			if (a.length > minBranchLength && a.branchProbability > 0.02 && agents.length < maxAgents) {
				const variance = random(-Math.PI / 16, Math.PI / 16);
				agents.splice(i, 1);
				for (const angle of [a.angle - branchAngle + variance, a.angle + branchAngle + variance]) {
					// only branches that still point upward survive
					if (Math.sin(angle) < 0.1) {
						agents.push(
							agent(
								a.x,
								a.y,
								angle,
								a.size * random(0.7, 0.9),
								a.branchProbability * 1.5,
								a.maxLength * 0.95
							)
						);
					}
				}
			}
		}
	}

	ctx.fillStyle = ground;
	ctx.fillRect(0, 0, s.width, s.height);
	seed();

	return {
		fps: 30,
		draw() {
			if (performance.now() - startTime > maxRuntime || agents.length === 0) return nextRound();
			for (let n = 0; n < speed; n++) grow();
		}
	};
}
