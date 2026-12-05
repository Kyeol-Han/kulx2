/**
 * 날짜별 선물 카드 렌더러 (12월 6일~9일 완성 + 확장형 구조)
 */

function escapeHtml(text) {
	return String(text)
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');
}

function renderBungeoppangSvg(couponTitle) {
	return `
	<div class="bungeo-wrap">
		<svg class="bungeo-svg" viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="슈크림이 들어간 붕어빵 쿠폰 일러스트">
			<defs>
				<linearGradient id="crustGrad" x1="15%" y1="10%" x2="85%" y2="90%">
					<stop offset="0%" stop-color="#f2b863"/>
					<stop offset="45%" stop-color="#d88a35"/>
					<stop offset="85%" stop-color="#b4631c"/>
					<stop offset="100%" stop-color="#8d4610"/>
				</linearGradient>
				<linearGradient id="finGrad" x1="0%" y1="0%" x2="100%" y2="100%">
					<stop offset="0%" stop-color="#e39c46"/>
					<stop offset="100%" stop-color="#9e5214"/>
				</linearGradient>
				<radialGradient id="custardGrad" cx="45%" cy="40%" r="60%">
					<stop offset="0%" stop-color="#fffce6"/>
					<stop offset="55%" stop-color="#ffe793"/>
					<stop offset="100%" stop-color="#f4c44e"/>
				</radialGradient>
			</defs>

			<!-- Warm Bakery Plate Shadow -->
			<ellipse cx="180" cy="186" rx="135" ry="18" fill="#8b5924" fill-opacity="0.16"/>

			<!-- Tail Fin -->
			<path d="M262 112 C294 74 328 64 338 78 C342 94 316 112 296 116 C318 122 340 140 334 156 C324 170 292 154 262 124 Z" fill="url(#finGrad)" stroke="#7f3f0e" stroke-width="2.5" stroke-linejoin="round"/>
			<path d="M278 112 L322 86 M278 118 L322 144 M282 115 L314 115" stroke="#7f3f0e" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>

			<!-- Dorsal & Belly Fins -->
			<path d="M128 52 C152 24 198 22 224 54 Z" fill="url(#finGrad)" stroke="#7f3f0e" stroke-width="2.5" stroke-linejoin="round"/>
			<path d="M148 168 C168 192 204 192 218 166 Z" fill="url(#finGrad)" stroke="#7f3f0e" stroke-width="2.5" stroke-linejoin="round"/>

			<!-- Main Fish Pastry Body -->
			<path d="M40 114 C44 68 106 42 178 46 C236 49 274 82 280 114 C274 148 234 176 174 178 C104 180 44 156 40 114 Z" fill="url(#crustGrad)" stroke="#7f3f0e" stroke-width="3"/>

			<!-- Crisp Waffle Emboss Texture -->
			<path d="M62 114 C72 80 118 60 176 62 C224 64 252 88 258 114 C252 140 222 162 174 163 C118 164 72 146 62 114 Z" fill="none" stroke="#a45717" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.45"/>

			<!-- Rich Custard Cream Bursting & Swirled on Body -->
			<path d="M122 86 C132 72 156 72 172 78 C192 70 218 76 226 92 C242 98 242 124 224 134 C214 150 186 154 168 146 C148 152 124 146 118 130 C104 118 106 96 122 86 Z" fill="url(#custardGrad)" stroke="#e4b33c" stroke-width="2"/>
			<!-- Vanilla Bean Specks in Custard -->
			<circle cx="132" cy="96" r="1.3" fill="#7c541f" opacity="0.65"/>
			<circle cx="212" cy="94" r="1.2" fill="#7c541f" opacity="0.65"/>
			<circle cx="144" cy="138" r="1.3" fill="#7c541f" opacity="0.65"/>
			<circle cx="206" cy="136" r="1.2" fill="#7c541f" opacity="0.65"/>

			<!-- Cute Eye & Smile (Vintage warm bakery charm) -->
			<circle cx="78" cy="100" r="6.5" fill="#4f2709"/>
			<circle cx="76" cy="98" r="2.1" fill="#fffdf7"/>
			<path d="M52 122 Q64 130 74 123" fill="none" stroke="#6d360d" stroke-width="2.5" stroke-linecap="round"/>

			<!-- Handwritten Cream Piping Text: "붕어빵 쿠폰" -->
			<text
				x="174"
				y="119"
				text-anchor="middle"
				fill="#6c390c"
				font-family="'Nanum Pen Script', 'Gaegu', cursive"
				font-size="33"
				font-weight="700"
				letter-spacing="1"
			>${escapeHtml(couponTitle)}</text>

			<!-- Subtle Creamy Highlight Over Text -->
			<text
				x="173"
				y="117.5"
				text-anchor="middle"
				fill="#b86b1a"
				fill-opacity="0.35"
				font-family="'Nanum Pen Script', 'Gaegu', cursive"
				font-size="33"
				font-weight="700"
				letter-spacing="1"
			>${escapeHtml(couponTitle)}</text>
		</svg>
	</div>
	`;
}

export function renderGiftHtml(gift) {
	if (gift.type === 'letter' || gift.type === 'carol' || gift.type === 'placeholder') {
		const stampLines = escapeHtml(gift.content.stampText || gift.dateLabel).replaceAll('\n', '<br>');
		const ctaHtml =
			gift.type === 'carol'
				? `<div class="gift-action-row">
						<a
							class="gift-cta-btn"
							href="${escapeHtml(gift.content.youtubeUrl)}"
							target="_blank"
							rel="noopener noreferrer"
						>
							<span>♪</span>
							<span>${escapeHtml(gift.content.buttonText)}</span>
						</a>
					</div>`
				: '';

		return `
		<article class="gift-card-frame gift-letter">
			<div class="letter-top-meta">
				<span class="letter-date-badge">${escapeHtml(gift.dateLabel)}</span>
				<div class="letter-stamp" aria-hidden="true">
					<span>🎄</span>
					<span>${stampLines}</span>
				</div>
			</div>
			<h2 id="gift-reveal-title" class="gift-heading">${escapeHtml(gift.title)}</h2>
			<p class="letter-body">${escapeHtml(gift.content.message)}</p>
			${ctaHtml}
			<p class="letter-signature">${escapeHtml(gift.content.signature || '')}</p>
		</article>
		`;
	}

	if (gift.type === 'coupon') {
		return `
		<article class="gift-card-frame gift-coupon">
			<span class="coupon-header-tag">CHO'S WINTER GIFT COUPON</span>
			<h2 id="gift-reveal-title" class="gift-heading">${escapeHtml(gift.title)}</h2>
			${renderBungeoppangSvg(gift.content.couponTitle)}
			<div class="coupon-notice">${escapeHtml(gift.content.notice)}</div>
			<p class="coupon-meta">${escapeHtml(gift.dateLabel)} · ${escapeHtml(gift.content.issuedTo)}</p>
		</article>
		`;
	}

	if (gift.type === 'video') {
		return `
		<article class="gift-card-frame gift-video-card">
			<span class="letter-date-badge" style="background: rgba(214, 173, 85, 0.18); border-color: rgba(214, 173, 85, 0.5); color: #f3dc9b;">
				${escapeHtml(gift.dateLabel)}
			</span>
			<h2 id="gift-reveal-title" class="gift-heading" style="margin-top: 12px;">${escapeHtml(gift.title)}</h2>
			<div class="cinema-frame">
				<div class="cinema-play-emblem" aria-hidden="true">▶</div>
				<p class="cinema-caption">${escapeHtml(gift.content.headline)}<br>${escapeHtml(gift.content.description)}</p>
			</div>
			<div class="gift-action-row" style="margin-top: 18px;">
				<a
					class="gift-cta-btn"
					href="${escapeHtml(gift.content.youtubeUrl)}"
					target="_blank"
					rel="noopener noreferrer"
				>
					<span>🎬</span>
					<span>${escapeHtml(gift.content.buttonText)}</span>
				</a>
			</div>
		</article>
		`;
	}

	if (gift.type === 'scratch') {
		return `
		<article class="gift-card-frame gift-scratch-card" id="scratch-card-root">
			<span class="coupon-header-tag">${escapeHtml(gift.content.ticketLabel)}</span>
			<h2 id="gift-reveal-title" class="gift-heading">${escapeHtml(gift.title)}</h2>
			<p class="scratch-instruction">${escapeHtml(gift.content.instruction)}</p>

			<div class="scratch-pad" id="scratch-pad">
				<div class="scratch-underlay" aria-live="polite">
					<span class="scratch-result-sparkle" aria-hidden="true">🎊</span>
					<strong class="scratch-result-text">${escapeHtml(gift.content.revealText)}</strong>
					<span class="scratch-result-sub">${escapeHtml(gift.content.subText)}</span>
				</div>
				<canvas id="scratch-canvas" class="scratch-canvas" aria-label="스크래치 복권 긁기 영역"></canvas>
			</div>

			<div class="scratch-actions">
				<button type="button" class="scratch-helper-btn" id="scratch-reveal-all-btn">한 번에 긁기</button>
				<button type="button" class="scratch-helper-btn" id="scratch-reset-btn" hidden>다시 긁기</button>
			</div>
		</article>
		`;
	}

	if (gift.type === 'quiz') {
		const optionsHtml = gift.content.options
			.map(
				(opt) => `
			<button
				type="button"
				class="quiz-option-btn"
				data-option-id="${opt.id}"
				aria-pressed="false"
			>
				<span class="quiz-option-check" aria-hidden="true"></span>
				<span class="quiz-option-num">${opt.id}번</span>
				<span class="quiz-option-label">${escapeHtml(opt.label)}</span>
			</button>
		`
			)
			.join('');

		return `
		<article class="gift-card-frame gift-quiz-card">
			<span class="letter-date-badge">${escapeHtml(gift.dateLabel)}</span>
			<h2 id="gift-reveal-title" class="gift-heading" style="margin-top: 10px;">${escapeHtml(gift.title)}</h2>
			<p class="quiz-question">${escapeHtml(gift.content.question)}</p>

			<div class="quiz-options" id="quiz-options">
				${optionsHtml}
			</div>

			<div class="quiz-feedback" id="quiz-feedback" aria-live="polite">
				<strong class="quiz-feedback__title" id="quiz-feedback-title">${escapeHtml(gift.content.feedback.empty)}</strong>
				<p class="quiz-feedback__sub" id="quiz-feedback-sub" hidden>${escapeHtml(gift.content.celebrationSub)}</p>
			</div>
		</article>
		`;
	}

	// Dec 25 Star Finale card
	return `
	<article class="gift-card-frame gift-finale-card">
		<span class="coupon-header-tag" style="background: var(--xmas-gold); color: #3c2404;">DECEMBER 25 · FINALE</span>
		<h2 id="gift-reveal-title" class="gift-heading" style="margin-top: 12px;">${escapeHtml(gift.content.headline || gift.title)}</h2>
		<div style="font-size: 3rem; margin: 8px 0;" aria-hidden="true">🌟</div>
		<p class="letter-body" style="color: #FFFDF7; font-size: 1.55rem;">${escapeHtml(gift.content.message)}</p>
		<p class="letter-signature" style="color: var(--xmas-gold-light);">${escapeHtml(gift.content.signature || '')}</p>
	</article>
	`;
}

export function mountGiftInteractions(gift, container) {
	if (!gift || !container) return;

	if (gift.type === 'scratch') {
		setupScratchCard(container);
	} else if (gift.type === 'quiz') {
		setupQuizCard(gift, container);
	}
}

function setupScratchCard(container) {
	const root = container.querySelector('#scratch-card-root');
	const pad = container.querySelector('#scratch-pad');
	const canvas = container.querySelector('#scratch-canvas');
	const revealAllBtn = container.querySelector('#scratch-reveal-all-btn');
	const resetBtn = container.querySelector('#scratch-reset-btn');
	if (!root || !pad || !canvas) return;

	const ctx = canvas.getContext('2d', { willReadFrequently: true });
	if (!ctx) return;

	let isDrawing = false;
	let isCompleted = false;
	let lastPoint = null;
	let strokeCount = 0;

	function paintFoil() {
		const width = Math.max(240, Math.round(pad.clientWidth || 340));
		const height = Math.max(150, Math.round(pad.clientHeight || 175));
		const dpr = Math.min(window.devicePixelRatio || 1, 2);

		canvas.width = width * dpr;
		canvas.height = height * dpr;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.globalCompositeOperation = 'source-over';

		// Brushed gold-foil surface
		const grad = ctx.createLinearGradient(0, 0, width, height);
		grad.addColorStop(0, '#e9c97b');
		grad.addColorStop(0.35, '#f7e5ab');
		grad.addColorStop(0.65, '#cfa045');
		grad.addColorStop(1, '#e8c46e');
		ctx.fillStyle = grad;
		ctx.fillRect(0, 0, width, height);

		// Subtle metallic diagonal sheen
		ctx.strokeStyle = 'rgba(255, 253, 247, 0.28)';
		ctx.lineWidth = 10;
		for (let x = -height; x < width + height; x += 28) {
			ctx.beginPath();
			ctx.moveTo(x, 0);
			ctx.lineTo(x + height * 0.6, height);
			ctx.stroke();
		}

		// Embossed scratch prompt
		ctx.fillStyle = 'rgba(92, 58, 12, 0.72)';
		ctx.font = '700 20px "Fredoka", "Jua", sans-serif';
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';
		ctx.fillText('✦ 여기를 긁어보세요 ✦', width / 2, height / 2);

		isCompleted = false;
		canvas.classList.remove('is-cleared');
		root.classList.remove('is-scratched');
		if (revealAllBtn) revealAllBtn.hidden = false;
		if (resetBtn) resetBtn.hidden = true;
	}

	function getLocalCoords(e) {
		const rect = canvas.getBoundingClientRect();
		return {
			x: e.clientX - rect.left,
			y: e.clientY - rect.top
		};
	}

	function scratchAt(pt) {
		ctx.globalCompositeOperation = 'destination-out';
		ctx.lineCap = 'round';
		ctx.lineJoin = 'round';
		ctx.lineWidth = 36;

		ctx.beginPath();
		if (lastPoint) {
			ctx.moveTo(lastPoint.x, lastPoint.y);
			ctx.lineTo(pt.x, pt.y);
		} else {
			ctx.arc(pt.x, pt.y, 18, 0, Math.PI * 2);
		}
		ctx.stroke();
		if (!lastPoint) ctx.fill();
		lastPoint = pt;
	}

	function checkProgress() {
		if (isCompleted) return;
		const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
		let transparent = 0;
		let total = 0;
		for (let i = 3; i < pixels.length; i += 32) {
			total += 1;
			if (pixels[i] < 40) transparent += 1;
		}
		if (total > 0 && transparent / total >= 0.42) {
			completeScratch();
		}
	}

	function completeScratch() {
		if (isCompleted) return;
		isCompleted = true;
		canvas.classList.add('is-cleared');
		root.classList.add('is-scratched');
		if (revealAllBtn) revealAllBtn.hidden = true;
		if (resetBtn) resetBtn.hidden = false;
	}

	canvas.addEventListener('pointerdown', (e) => {
		if (isCompleted) return;
		isDrawing = true;
		lastPoint = null;
		canvas.setPointerCapture?.(e.pointerId);
		scratchAt(getLocalCoords(e));
	});

	canvas.addEventListener('pointermove', (e) => {
		if (!isDrawing || isCompleted) return;
		scratchAt(getLocalCoords(e));
		strokeCount += 1;
		if (strokeCount % 6 === 0) checkProgress();
	});

	const stopDrawing = () => {
		if (!isDrawing) return;
		isDrawing = false;
		lastPoint = null;
		checkProgress();
	};

	canvas.addEventListener('pointerup', stopDrawing);
	canvas.addEventListener('pointercancel', stopDrawing);

	revealAllBtn?.addEventListener('click', completeScratch);
	resetBtn?.addEventListener('click', paintFoil);

	window.requestAnimationFrame(paintFoil);
}

function setupQuizCard(gift, container) {
	const optionsWrap = container.querySelector('#quiz-options');
	const feedbackBox = container.querySelector('#quiz-feedback');
	const feedbackTitle = container.querySelector('#quiz-feedback-title');
	const feedbackSub = container.querySelector('#quiz-feedback-sub');
	if (!optionsWrap || !feedbackBox || !feedbackTitle || !feedbackSub) return;

	const selectedIds = new Set();
	const totalOptions = gift.content.options.length;

	function updateQuizFeedback() {
		const count = selectedIds.size;
		feedbackBox.classList.remove('is-correct', 'is-partial');
		feedbackSub.hidden = true;

		if (count === 0) {
			feedbackTitle.textContent = gift.content.feedback.empty;
		} else if (count === 1) {
			feedbackTitle.textContent = gift.content.feedback.one;
			feedbackBox.classList.add('is-partial');
		} else if (count === 2) {
			feedbackTitle.textContent = gift.content.feedback.two;
			feedbackBox.classList.add('is-partial');
		} else if (count >= totalOptions) {
			feedbackTitle.textContent = gift.content.feedback.all;
			feedbackBox.classList.add('is-correct');
			feedbackSub.hidden = false;
		}
	}

	optionsWrap.querySelectorAll('.quiz-option-btn').forEach((btn) => {
		btn.addEventListener('click', () => {
			const id = btn.dataset.optionId;
			if (selectedIds.has(id)) {
				selectedIds.delete(id);
				btn.classList.remove('is-selected');
				btn.setAttribute('aria-pressed', 'false');
			} else {
				selectedIds.add(id);
				btn.classList.add('is-selected');
				btn.setAttribute('aria-pressed', 'true');
			}
			updateQuizFeedback();
		});
	});
}
