/**
 * 12월 25일 별 오너먼트 특별 피날레 애니메이션
 * - 1회 클릭으로 강렬한 금색 빛, 옆으로 회전하며 발산, 폭죽 입자, 상승, 섬광, 마지막 선물 공개
 */

const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

const FINALE_STAR_SVG = `
<svg class="finale-star-hero" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
	<defs>
		<radialGradient id="finaleStarCore" cx="50%" cy="45%" r="55%">
			<stop offset="0%" stop-color="#ffffff"/>
			<stop offset="40%" stop-color="#fff0ab"/>
			<stop offset="80%" stop-color="#D6AD55"/>
			<stop offset="100%" stop-color="#a67418"/>
		</radialGradient>
	</defs>
	<polygon
		points="60,8 73,42 110,43 81,66 91,104 60,82 29,104 39,66 10,43 47,42"
		fill="url(#finaleStarCore)"
		stroke="#FFFDF7"
		stroke-width="2.5"
		stroke-linejoin="round"
	/>
</svg>
`;

export function createStarFinale({ onCompleteFinale }) {
	const overlay = document.getElementById('star-finale-overlay');
	const canvas = document.getElementById('fireworks-canvas');
	const starStage = document.getElementById('star-ascend-stage');
	const flash = document.getElementById('star-flash');

	let running = false;

	function launchFireworks() {
		const ctx = canvas.getContext('2d');
		if (!ctx) return () => {};

		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const width = window.innerWidth;
		const height = window.innerHeight;
		canvas.width = Math.floor(width * dpr);
		canvas.height = Math.floor(height * dpr);
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

		const particles = [];
		const colors = ['#FFFDF7', '#f3dc9b', '#D6AD55', '#ffd782', '#ff7e79'];

		function burst(cx, cy, count = 68, speedScale = 1) {
			for (let i = 0; i < count; i++) {
				const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
				const speed = (1.8 + Math.random() * 5.2) * speedScale;
				particles.push({
					x: cx,
					y: cy,
					vx: Math.cos(angle) * speed,
					vy: Math.sin(angle) * speed,
					alpha: 1,
					decay: 0.012 + Math.random() * 0.012,
					size: 1.5 + Math.random() * 2.8,
					color: colors[i % colors.length]
				});
			}
		}

		// 트리 꼭대기 주변 중심 폭발 + 다중 폭죽
		burst(width * 0.5, height * 0.56, 85, 1.15);
		const timer1 = window.setTimeout(() => burst(width * 0.34, height * 0.38, 60, 1.0), 650);
		const timer2 = window.setTimeout(() => burst(width * 0.66, height * 0.36, 60, 1.0), 1050);
		const timer3 = window.setTimeout(() => burst(width * 0.5, height * 0.24, 95, 1.35), 1650);

		let rafId = null;
		function frame() {
			ctx.fillStyle = 'rgba(3, 12, 8, 0.22)';
			ctx.fillRect(0, 0, width, height);

			for (let i = particles.length - 1; i >= 0; i--) {
				const p = particles[i];
				p.x += p.vx;
				p.y += p.vy;
				p.vy += 0.05; // gentle gravity
				p.vx *= 0.985;
				p.alpha -= p.decay;

				if (p.alpha <= 0) {
					particles.splice(i, 1);
					continue;
				}

				ctx.beginPath();
				ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
				ctx.fillStyle = p.color;
				ctx.globalAlpha = Math.max(0, p.alpha);
				ctx.fill();
			}
			ctx.globalAlpha = 1;
			rafId = window.requestAnimationFrame(frame);
		}

		rafId = window.requestAnimationFrame(frame);

		return () => {
			window.clearTimeout(timer1);
			window.clearTimeout(timer2);
			window.clearTimeout(timer3);
			if (rafId) window.cancelAnimationFrame(rafId);
		};
	}

	async function play(starGift) {
		if (running) return;
		running = true;

		overlay.hidden = false;
		flash.classList.remove('is-active');
		starStage.innerHTML = FINALE_STAR_SVG;

		const stopFireworks = launchFireworks();

		// 별이 회전하며 상승하는 동안 클라이맥스 섬광 타이밍
		await wait(2300);
		flash.classList.add('is-active');
		await wait(650);

		stopFireworks();
		overlay.hidden = true;
		flash.classList.remove('is-active');
		starStage.innerHTML = '';

		running = false;
		onCompleteFinale(starGift);
	}

	return { play };
}
