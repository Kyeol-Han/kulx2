/**
 * 은은하게 내리는 눈과 반짝이는 금색 입자 캔버스 + 상단 크리스마스 조명
 */

export function initAmbientEffects() {
	renderTopFairyLights();

	const canvas = document.getElementById('ambient-canvas');
	if (!canvas) return;
	const ctx = canvas.getContext('2d');
	if (!ctx) return;

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	let width = 0;
	let height = 0;
	let dpr = 1;
	let rafId = null;

	const snowParticles = [];
	const goldParticles = [];

	function resize() {
		dpr = Math.min(window.devicePixelRatio || 1, 2);
		width = window.innerWidth;
		height = window.innerHeight;
		canvas.width = Math.floor(width * dpr);
		canvas.height = Math.floor(height * dpr);
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	}

	function seedParticles() {
		snowParticles.length = 0;
		goldParticles.length = 0;
		const snowCount = width < 640 ? 42 : 68;
		const goldCount = width < 640 ? 18 : 30;

		for (let i = 0; i < snowCount; i++) {
			snowParticles.push({
				x: Math.random() * width,
				y: Math.random() * height,
				r: 1.1 + Math.random() * 2.4,
				speedY: 0.32 + Math.random() * 0.72,
				drift: (Math.random() - 0.5) * 0.35,
				phase: Math.random() * Math.PI * 2,
				alpha: 0.35 + Math.random() * 0.55
			});
		}

		for (let i = 0; i < goldCount; i++) {
			goldParticles.push({
				x: Math.random() * width,
				y: Math.random() * height,
				r: 0.9 + Math.random() * 1.9,
				speedY: -0.12 - Math.random() * 0.25,
				phase: Math.random() * Math.PI * 2,
				twinkleSpeed: 0.02 + Math.random() * 0.03
			});
		}
	}

	function drawStaticFrame() {
		ctx.clearRect(0, 0, width, height);
		for (const p of snowParticles) {
			ctx.beginPath();
			ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
			ctx.fillStyle = `rgba(255, 253, 247, ${p.alpha})`;
			ctx.fill();
		}
	}

	function tick() {
		ctx.clearRect(0, 0, width, height);

		for (const p of snowParticles) {
			p.phase += 0.012;
			p.y += p.speedY;
			p.x += p.drift + Math.sin(p.phase) * 0.24;

			if (p.y > height + 8) {
				p.y = -8;
				p.x = Math.random() * width;
			}
			if (p.x > width + 8) p.x = -8;
			if (p.x < -8) p.x = width + 8;

			ctx.beginPath();
			ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
			ctx.fillStyle = `rgba(255, 253, 247, ${p.alpha})`;
			ctx.fill();
		}

		for (const g of goldParticles) {
			g.phase += g.twinkleSpeed;
			g.y += g.speedY;
			g.x += Math.cos(g.phase * 0.7) * 0.18;

			if (g.y < -10) {
				g.y = height + 10;
				g.x = Math.random() * width;
			}

			const alpha = 0.22 + (Math.sin(g.phase) * 0.5 + 0.5) * 0.58;
			ctx.beginPath();
			ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
			ctx.fillStyle = `rgba(243, 220, 155, ${alpha.toFixed(3)})`;
			ctx.fill();
		}

		rafId = window.requestAnimationFrame(tick);
	}

	resize();
	seedParticles();

	if (reducedMotion) {
		drawStaticFrame();
	} else {
		rafId = window.requestAnimationFrame(tick);
	}

	window.addEventListener('resize', () => {
		resize();
		seedParticles();
		if (reducedMotion) drawStaticFrame();
	});

	return () => {
		if (rafId) window.cancelAnimationFrame(rafId);
	};
}

function renderTopFairyLights() {
	const container = document.getElementById('top-lights');
	if (!container) return;
	const count = window.innerWidth < 600 ? 12 : 20;
	container.innerHTML = Array.from({ length: count }, () => '<span class="fairy-bulb"></span>').join('');
}
