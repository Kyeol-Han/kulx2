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

function renderFlowerIconSvg(flower, size = 58) {
	return `
	<svg viewBox="0 0 80 86" width="${size}" height="${Math.round(size * 1.07)}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
		<path d="M40 42 L40 82" stroke="#2d6e4e" stroke-width="4" stroke-linecap="round"/>
		<path d="M40 66 Q26 58 24 48 Q35 50 40 62Z" fill="#3a8b63"/>
		<path d="M40 62 Q54 54 56 44 Q45 46 40 58Z" fill="#2d6e4e"/>
		<g transform="translate(40,32)">
			<ellipse cx="0" cy="-16" rx="9" ry="13" fill="${flower.petal}"/>
			<ellipse cx="15" cy="-5" rx="9" ry="13" transform="rotate(72 15 -5)" fill="${flower.petalLight}"/>
			<ellipse cx="9" cy="13" rx="9" ry="13" transform="rotate(144 9 13)" fill="${flower.petal}"/>
			<ellipse cx="-9" cy="13" rx="9" ry="13" transform="rotate(216 -9 13)" fill="${flower.petalLight}"/>
			<ellipse cx="-15" cy="-5" rx="9" ry="13" transform="rotate(288 -15 -5)" fill="${flower.petal}"/>
			<circle cx="0" cy="0" r="8.5" fill="${flower.center}" stroke="rgba(60,35,10,0.25)" stroke-width="1.2"/>
		</g>
	</svg>
	`;
}

function renderCustomBouquetSvg(selectedFlowers) {
	const count = selectedFlowers.length;
	const positions = [];
	const spread = Math.min(115, Math.max(24, (count - 1) * 26));
	for (let i = 0; i < count; i++) {
		const ratio = count === 1 ? 0 : (i / (count - 1)) * 2 - 1; // -1 .. 1
		const cx = 160 + ratio * (spread * 0.68);
		const cy = 96 + Math.abs(ratio) * 22 + (i % 2 === 0 ? -8 : 8);
		const scale = count <= 3 ? 1.08 : 0.92;
		positions.push({ flower: selectedFlowers[i], cx, cy, scale });
	}

	const stemsSvg = positions
		.map(
			(p) =>
				`<line x1="${p.cx}" y1="${p.cy + 10}" x2="160" y2="215" stroke="#2a6b4b" stroke-width="4.5" stroke-linecap="round"/>`
		)
		.join('');

	const blossomsSvg = positions
		.map(
			(p) => `
		<g transform="translate(${p.cx}, ${p.cy}) scale(${p.scale})">
			<ellipse cx="0" cy="-16" rx="10" ry="14" fill="${p.flower.petal}" stroke="rgba(0,0,0,0.12)" stroke-width="0.8"/>
			<ellipse cx="15" cy="-5" rx="10" ry="14" transform="rotate(72 15 -5)" fill="${p.flower.petalLight}" stroke="rgba(0,0,0,0.12)" stroke-width="0.8"/>
			<ellipse cx="9" cy="13" rx="10" ry="14" transform="rotate(144 9 13)" fill="${p.flower.petal}" stroke="rgba(0,0,0,0.12)" stroke-width="0.8"/>
			<ellipse cx="-9" cy="13" rx="10" ry="14" transform="rotate(216 -9 13)" fill="${p.flower.petalLight}" stroke="rgba(0,0,0,0.12)" stroke-width="0.8"/>
			<ellipse cx="-15" cy="-5" rx="10" ry="14" transform="rotate(288 -15 -5)" fill="${p.flower.petal}" stroke="rgba(0,0,0,0.12)" stroke-width="0.8"/>
			<circle cx="0" cy="0" r="8.5" fill="${p.flower.center}" stroke="rgba(60,35,10,0.28)" stroke-width="1.2"/>
		</g>
	`
		)
		.join('');

	return `
	<svg class="bouquet-svg" viewBox="0 0 320 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="초은이 선택한 꽃들로 만든 크리스마스 꽃다발">
		<defs>
			<linearGradient id="wrapKraft" x1="15%" y1="0%" x2="85%" y2="100%">
				<stop offset="0%" stop-color="#ebd8b8"/>
				<stop offset="55%" stop-color="#d4b483"/>
				<stop offset="100%" stop-color="#b18a52"/>
			</linearGradient>
			<linearGradient id="wrapBack" x1="0%" y1="0%" x2="100%" y2="100%">
				<stop offset="0%" stop-color="#c39f6b"/>
				<stop offset="100%" stop-color="#96703c"/>
			</linearGradient>
		</defs>

		<!-- Back Kraft Paper Cone -->
		<polygon points="82,118 160,72 238,118 176,266 144,266" fill="url(#wrapBack)" stroke="#8b6332" stroke-width="2"/>

		<!-- Greenery Leaves -->
		<ellipse cx="105" cy="128" rx="28" ry="12" transform="rotate(-32 105 128)" fill="#2d7a56"/>
		<ellipse cx="215" cy="128" rx="28" ry="12" transform="rotate(32 215 128)" fill="#1f6143"/>
		<ellipse cx="160" cy="112" rx="16" ry="30" fill="#266e4c"/>

		<!-- Stems & Blossoms -->
		${stemsSvg}
		${blossomsSvg}

		<!-- Front Kraft Paper Wrap -->
		<path d="M90 144 Q160 176 230 144 L178 268 Q160 274 142 268 Z" fill="url(#wrapKraft)" stroke="#8b6332" stroke-width="2"/>
		<path d="M96 150 Q160 180 224 150" fill="none" stroke="#fff8e8" stroke-width="2" opacity="0.6"/>

		<!-- Christmas Red & Gold Ribbon -->
		<rect x="140" y="196" width="40" height="14" rx="4" fill="#B82025" stroke="#D6AD55" stroke-width="1.6"/>
		<path d="M158 202 C136 184 118 198 128 214 C136 224 152 212 158 204Z" fill="#d93237" stroke="#D6AD55" stroke-width="1.5"/>
		<path d="M162 202 C184 184 202 198 192 214 C184 224 168 212 162 204Z" fill="#d93237" stroke="#D6AD55" stroke-width="1.5"/>
		<path d="M152 210 L138 248 L150 242 L158 212Z" fill="#B82025" stroke="#D6AD55" stroke-width="1.2"/>
		<path d="M168 210 L182 248 L170 242 L162 212Z" fill="#B82025" stroke="#D6AD55" stroke-width="1.2"/>
		<circle cx="160" cy="203" r="6" fill="#D6AD55" stroke="#FFFDF7" stroke-width="1.3"/>
	</svg>
	`;
}

export function renderGiftHtml(gift, customData = null) {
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

	if (gift.type === 'gacha') {
		return `
		<article class="gift-card-frame gift-gacha-card" id="gacha-card-root">
			<span class="letter-date-badge">${escapeHtml(gift.dateLabel)}</span>
			<h2 id="gift-reveal-title" class="gift-heading" style="margin-top: 10px;">${escapeHtml(gift.title)}</h2>

			<div class="gacha-question-banner" id="gacha-question-banner">
				<div class="gacha-flash-overlay" id="gacha-flash-overlay" aria-hidden="true"></div>
				<p class="gacha-question-text" id="gacha-question-text">${escapeHtml(gift.content.initialQuestion)}</p>
			</div>

			<div class="gacha-stage">
				<div class="gacha-machine" id="gacha-machine">
					<div class="gacha-dome" aria-hidden="true">
						<span class="gacha-mini-cap gacha-mini-cap--1"></span>
						<span class="gacha-mini-cap gacha-mini-cap--2"></span>
						<span class="gacha-mini-cap gacha-mini-cap--3"></span>
						<span class="gacha-mini-cap gacha-mini-cap--4"></span>
						<span class="gacha-mini-cap gacha-mini-cap--5"></span>
						<span class="gacha-mini-cap gacha-mini-cap--6"></span>
					</div>
					<div class="gacha-body">
						<div class="gacha-plate">LUCKY CAPSULE</div>
						<div class="gacha-chute" aria-hidden="true"></div>
					</div>
					<button type="button" class="gacha-lever" id="gacha-lever-btn" aria-label="캡슐 뽑기 레버 내리기">
						<span class="gacha-lever__arm"></span>
						<span class="gacha-lever__knob"></span>
					</button>
				</div>

				<div class="gacha-tray" id="gacha-tray">
					<button type="button" class="gacha-dispensed-capsule" id="gacha-capsule-btn" hidden aria-label="나온 캡슐 열어보기">
						<span class="capsule-half capsule-half--top"></span>
						<span class="capsule-half capsule-half--bottom"></span>
						<span class="capsule-tap-hint">눌러서 열기!</span>
					</button>
					<div class="gacha-opened-msg" id="gacha-opened-msg" hidden aria-live="polite">
						<span class="gacha-opened-badge">CAPSULE OPEN ✨</span>
						<strong class="gacha-opened-text">${escapeHtml(gift.content.capsuleMessage)}</strong>
					</div>
				</div>
			</div>

			<div class="scratch-actions">
				<button type="button" class="gift-cta-btn" id="gacha-pull-cta" style="padding: 11px 22px; font-size: 0.94rem;">레버 내리기</button>
				<button type="button" class="scratch-helper-btn" id="gacha-reset-btn" hidden>다시 뽑기</button>
			</div>
		</article>
		`;
	}

	if (gift.type === 'bouquet') {
		const savedIds = customData && Array.isArray(customData.flowerIds) ? customData.flowerIds : [];
		const savedFlowers = savedIds
			.map((id) => gift.content.flowers.find((f) => f.id === id))
			.filter(Boolean);

		if (savedFlowers.length > 0) {
			return `
			<article class="gift-card-frame gift-bouquet-card" id="bouquet-card-root">
				<span class="coupon-header-tag" style="background: var(--forest-green); border: 1px solid var(--xmas-gold);">
					${escapeHtml(gift.dateLabel)} · MY BOUQUET
				</span>
				<h2 id="gift-reveal-title" class="gift-heading">${escapeHtml(gift.title)}</h2>
				<p class="bouquet-sub">초은이가 직접 고른 ${savedFlowers.length}가지 꽃으로 완성한 크리스마스 꽃다발이에요</p>

				<div class="bouquet-showcase">
					${renderCustomBouquetSvg(savedFlowers)}
				</div>

				<div class="bouquet-chips">
					${savedFlowers
						.map(
							(f) =>
								`<span class="bouquet-chip"><span class="bouquet-chip__dot" style="background:${f.petal};"></span>${escapeHtml(f.name)}</span>`
						)
						.join('')}
				</div>

				<p class="bouquet-saved-note">✓ 선물 보관함에 안전하게 저장되어 있어요</p>
				<div class="scratch-actions">
					<button type="button" class="scratch-helper-btn" id="bouquet-remake-btn">꽃밭에서 다시 만들기</button>
				</div>
			</article>
			`;
		}

		return `
		<article class="gift-card-frame gift-bouquet-card" id="bouquet-card-root">
			<span class="coupon-header-tag" style="background: var(--forest-green); border: 1px solid var(--xmas-gold);">
				${escapeHtml(gift.dateLabel)} · FLOWER GARDEN
			</span>
			<h2 id="gift-reveal-title" class="gift-heading">${escapeHtml(gift.content.headline)}</h2>
			<p class="bouquet-sub">${escapeHtml(gift.content.instruction)}</p>

			<div class="flower-garden-grid" id="flower-garden-grid">
				${gift.content.flowers
					.map(
						(flower) => `
					<button
						type="button"
						class="flower-tile"
						data-flower-id="${flower.id}"
						aria-pressed="false"
					>
						<span class="flower-tile__art">${renderFlowerIconSvg(flower)}</span>
						<span class="flower-tile__name">${escapeHtml(flower.name)}</span>
					</button>
				`
					)
					.join('')}
			</div>

			<p class="bouquet-selected-count" id="bouquet-selected-count">선택한 꽃: 0송이</p>

			<div class="gift-action-row" style="margin-top: 14px;">
				<button type="button" class="gift-cta-btn" id="make-bouquet-btn">
					<span>💐</span>
					<span>${escapeHtml(gift.content.buttonText)}</span>
				</button>
			</div>
		</article>
		`;
	}

	if (gift.type === 'acrostic') {
		const stampLines = escapeHtml(gift.content.stampText || gift.dateLabel).replaceAll('\n', '<br>');
		const linesHtml = gift.content.lines
			.map(
				(row) => `
			<div class="acrostic-row">
				<span class="acrostic-syllable">${escapeHtml(row.syllable)}</span>
				<span class="acrostic-line">${escapeHtml(row.text)}</span>
			</div>
		`
			)
			.join('');

		return `
		<article class="gift-card-frame gift-letter gift-acrostic-card">
			<div class="letter-top-meta">
				<span class="letter-date-badge">${escapeHtml(gift.dateLabel)}</span>
				<div class="letter-stamp" aria-hidden="true">
					<span>🎄</span>
					<span>${stampLines}</span>
				</div>
			</div>
			<h2 id="gift-reveal-title" class="gift-heading">${escapeHtml(gift.title)}</h2>
			<div class="acrostic-list">
				${linesHtml}
			</div>
			<p class="letter-signature">${escapeHtml(gift.content.signature || '')}</p>
		</article>
		`;
	}

	if (gift.type === 'ticket') {
		return `
		<article class="gift-card-frame gift-gold-ticket">
			<div class="ticket-shimmer" aria-hidden="true"></div>
			<div class="ticket-inner">
				<span class="ticket-badge">${escapeHtml(gift.content.badge)}</span>
				<h2 id="gift-reveal-title" class="ticket-title">${escapeHtml(gift.title)}</h2>
				<div class="ticket-divider" aria-hidden="true"><span>✦</span></div>
				<p class="ticket-headline">${escapeHtml(gift.content.headline)}</p>
				<div class="ticket-usage-box">
					<span class="ticket-usage-label">${escapeHtml(gift.content.howToUseLabel)}</span>
					<p class="ticket-usage-text">${escapeHtml(gift.content.howToUse)}</p>
				</div>
				<p class="ticket-guest">${escapeHtml(gift.dateLabel)} · ${escapeHtml(gift.content.guest)}</p>
			</div>
		</article>
		`;
	}

	if (gift.type === 'santa') {
		const savedWish = customData && typeof customData.wish === 'string' ? customData.wish.trim() : '';
		if (savedWish) {
			return `
			<article class="gift-card-frame gift-santa-card" id="santa-card-root">
				<span class="coupon-header-tag">${escapeHtml(gift.dateLabel)} · SANTA'S CHECK</span>
				<h2 id="gift-reveal-title" class="gift-heading" style="color: var(--xmas-gold-light);">${escapeHtml(gift.title)}</h2>
				<div class="santa-result-badge">${escapeHtml(gift.content.passedText)}</div>
				<div class="santa-wish-saved-box">
					<p class="santa-final-msg">${escapeHtml(gift.content.finalMessage)}</p>
					<div class="santa-wish-quote">“${escapeHtml(savedWish)}”</div>
					<p class="santa-saved-note">✓ 초은이의 소원이 선물 보관함에 저장되었어요</p>
				</div>
				<div class="scratch-actions">
					<button type="button" class="scratch-helper-btn" id="santa-retry-btn">소원 다시 적기</button>
				</div>
			</article>
			`;
		}

		return `
		<article class="gift-card-frame gift-santa-card" id="santa-card-root">
			<span class="coupon-header-tag">${escapeHtml(gift.dateLabel)} · SANTA'S CHECK</span>
			<h2 id="gift-reveal-title" class="gift-heading" style="color: var(--xmas-gold-light);">${escapeHtml(gift.title)}</h2>

			<div id="santa-hold-phase">
				<p class="santa-prompt" id="santa-prompt">${escapeHtml(gift.content.holdPrompt)}</p>

				<div class="santa-palm-arena">
					<button type="button" class="santa-palm-btn" id="santa-palm-btn" aria-label="산타 손바닥 3초간 누르기">
						<svg class="santa-progress-ring" viewBox="0 0 160 160" aria-hidden="true">
							<circle class="santa-ring-track" cx="80" cy="80" r="70"/>
							<circle class="santa-ring-fill" id="santa-ring-fill" cx="80" cy="80" r="70"/>
						</svg>
						<svg class="santa-palm-svg" viewBox="0 0 120 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
							<!-- Santa White Cuff & Red Sleeve -->
							<rect x="34" y="96" width="52" height="26" rx="8" fill="#B82025" stroke="#D6AD55" stroke-width="2"/>
							<rect x="28" y="88" width="64" height="16" rx="8" fill="#FFFDF7" stroke="#d8cfc0" stroke-width="1.5"/>
							<!-- Warm Glove / Palm -->
							<path d="M36 90 C30 78 24 66 24 54 C24 47 32 46 36 53 L38 60 L38 30 C38 23 47 23 47 30 L47 54 L51 22 C51 15 61 15 61 22 L61 52 L65 24 C65 17 75 18 75 25 L74 54 L80 34 C82 28 91 30 89 37 L82 72 C80 82 74 90 66 90 Z" fill="#ffe1c6" stroke="#c9936d" stroke-width="2.2" stroke-linejoin="round"/>
							<circle cx="58" cy="70" r="10" fill="#f7c8a6" opacity="0.55"/>
						</svg>
					</button>
				</div>

				<div class="santa-eval-box">
					<p class="santa-eval-text" id="santa-eval-text" aria-live="polite"></p>
				</div>
			</div>

			<div id="santa-wish-phase" hidden>
				<div class="santa-result-badge santa-pop">${escapeHtml(gift.content.passedText)}</div>
				<form id="santa-wish-form" class="santa-wish-form">
					<textarea
						id="santa-wish-input"
						class="santa-wish-input"
						rows="3"
						maxlength="200"
						placeholder="${escapeHtml(gift.content.wishPlaceholder)}"
					></textarea>
					<button type="submit" class="gift-cta-btn" id="santa-wish-submit">
						<span>✨</span>
						<span>${escapeHtml(gift.content.submitLabel)}</span>
					</button>
				</form>
			</div>
		</article>
		`;
	}

	if (gift.type === 'hotchoco') {
		return `
		<article class="gift-card-frame gift-hotchoco-ticket">
			<span class="coupon-header-tag" style="background: var(--forest-green); border: 1px solid var(--xmas-gold);">
				${escapeHtml(gift.content.badge)}
			</span>
			<div class="hotchoco-art">
				<svg viewBox="0 0 220 170" width="190" height="146" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="따뜻한 핫초코 머그컵 일러스트">
					<!-- Rising Steam -->
					<path d="M84 42 Q76 28 86 16" fill="none" stroke="#fffdf7" stroke-width="3" stroke-linecap="round" opacity="0.68"/>
					<path d="M108 38 Q116 24 106 12" fill="none" stroke="#fffdf7" stroke-width="3" stroke-linecap="round" opacity="0.82"/>
					<path d="M132 42 Q124 28 134 16" fill="none" stroke="#fffdf7" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
					<!-- Mug Handle -->
					<path d="M156 80 C184 80 186 126 152 126" fill="none" stroke="#FFFDF7" stroke-width="11" stroke-linecap="round"/>
					<path d="M156 80 C184 80 186 126 152 126" fill="none" stroke="#B82025" stroke-width="6" stroke-linecap="round"/>
					<!-- Mug Body -->
					<path d="M56 64 L158 64 L150 138 C148 150 136 156 107 156 C78 156 66 150 64 138 Z" fill="#B82025" stroke="#D6AD55" stroke-width="3"/>
					<path d="M62 104 Q107 116 152 104" fill="none" stroke="#D6AD55" stroke-width="2.5" stroke-dasharray="4 4"/>
					<!-- Hot Cocoa Surface & Marshmallows -->
					<ellipse cx="107" cy="64" rx="51" ry="13" fill="#592e14" stroke="#FFFDF7" stroke-width="3"/>
					<rect x="82" y="52" width="16" height="12" rx="4" transform="rotate(-10 82 52)" fill="#FFFDF7" stroke="#e4d6c3" stroke-width="1"/>
					<rect x="102" y="48" width="17" height="13" rx="4" transform="rotate(8 102 48)" fill="#FFFDF7" stroke="#e4d6c3" stroke-width="1"/>
					<rect x="120" y="54" width="15" height="11" rx="4" transform="rotate(-6 120 54)" fill="#FFFDF7" stroke="#e4d6c3" stroke-width="1"/>
					<!-- Snowflake on Mug -->
					<circle cx="107" cy="126" r="10" fill="rgba(255,253,247,0.18)" stroke="#f3dc9b" stroke-width="1.4"/>
					<text x="107" y="131" text-anchor="middle" fill="#FFFDF7" font-size="13">❄</text>
				</svg>
			</div>
			<h2 id="gift-reveal-title" class="hotchoco-title">${escapeHtml(gift.content.ticketTitle)}</h2>
			<div class="coupon-notice">
				<strong style="display:block; margin-bottom:4px; color:#B82025;">${escapeHtml(gift.content.howToUseLabel)}</strong>
				${escapeHtml(gift.content.howToUse)}
			</div>
			<p class="coupon-meta">${escapeHtml(gift.dateLabel)} · ${escapeHtml(gift.content.footer)}</p>
		</article>
		`;
	}

	if (gift.type === 'receipt') {
		const rowsHtml = gift.content.items
			.map(
				(item) => `
			<tr class="receipt-row ${item.refunded ? 'is-refunded' : ''}">
				<td class="receipt-col-name">
					<span>${escapeHtml(item.name)}</span>
					${item.refunded ? '<span class="receipt-refund-stamp">환불</span>' : ''}
				</td>
				<td class="receipt-col-qty">${escapeHtml(item.qty)}</td>
				<td class="receipt-col-price">${escapeHtml(item.price)}</td>
			</tr>
		`
			)
			.join('');

		return `
		<article class="gift-card-frame gift-receipt-card">
			<div class="receipt-zigzag receipt-zigzag--top" aria-hidden="true"></div>
			<div class="receipt-paper">
				<p class="receipt-store">${escapeHtml(gift.content.storeName)}</p>
				<h2 id="gift-reveal-title" class="receipt-title">${escapeHtml(gift.title)}</h2>
				<p class="receipt-meta">${escapeHtml(gift.dateLabel)} · ${escapeHtml(gift.content.receiptNo)}</p>

				<div class="receipt-rule"></div>

				<table class="receipt-table" aria-label="연말결산 영수증 내역">
					<thead>
						<tr>
							<th class="receipt-col-name">품목</th>
							<th class="receipt-col-qty">수량</th>
							<th class="receipt-col-price">가격</th>
						</tr>
					</thead>
					<tbody>
						${rowsHtml}
					</tbody>
				</table>

				<div class="receipt-rule"></div>

				<div class="receipt-total-row">
					<span>${escapeHtml(gift.content.totalLabel)}</span>
					<strong>${escapeHtml(gift.content.totalValue)}</strong>
				</div>

				<div class="receipt-barcode" aria-hidden="true">
					<svg viewBox="0 0 220 38" width="200" height="34" xmlns="http://www.w3.org/2000/svg">
						<g fill="#2b2118">
							<rect x="4" y="2" width="3" height="32"/>
							<rect x="10" y="2" width="1.5" height="32"/>
							<rect x="15" y="2" width="4" height="32"/>
							<rect x="23" y="2" width="2" height="32"/>
							<rect x="29" y="2" width="5" height="32"/>
							<rect x="38" y="2" width="1.5" height="32"/>
							<rect x="43" y="2" width="3" height="32"/>
							<rect x="50" y="2" width="2" height="32"/>
							<rect x="56" y="2" width="4.5" height="32"/>
							<rect x="65" y="2" width="1.5" height="32"/>
							<rect x="70" y="2" width="3.5" height="32"/>
							<rect x="78" y="2" width="2" height="32"/>
							<rect x="84" y="2" width="5" height="32"/>
							<rect x="93" y="2" width="2" height="32"/>
							<rect x="99" y="2" width="3.5" height="32"/>
							<rect x="106" y="2" width="1.5" height="32"/>
							<rect x="112" y="2" width="4" height="32"/>
							<rect x="120" y="2" width="2.5" height="32"/>
							<rect x="127" y="2" width="5" height="32"/>
							<rect x="136" y="2" width="1.5" height="32"/>
							<rect x="142" y="2" width="3" height="32"/>
							<rect x="149" y="2" width="4.5" height="32"/>
							<rect x="158" y="2" width="2" height="32"/>
							<rect x="164" y="2" width="3.5" height="32"/>
							<rect x="172" y="2" width="1.5" height="32"/>
							<rect x="178" y="2" width="5" height="32"/>
							<rect x="187" y="2" width="2" height="32"/>
							<rect x="193" y="2" width="4" height="32"/>
							<rect x="201" y="2" width="1.5" height="32"/>
							<rect x="206" y="2" width="3.5" height="32"/>
							<rect x="213" y="2" width="3" height="32"/>
						</g>
					</svg>
				</div>
				<p class="receipt-footer">${escapeHtml(gift.content.footerNote)}</p>
			</div>
			<div class="receipt-zigzag receipt-zigzag--bottom" aria-hidden="true"></div>
		</article>
		`;
	}

	if (gift.type === 'wand') {
		return `
		<article class="gift-card-frame gift-wand-card" id="wand-card-root">
			<span class="coupon-header-tag" style="background: #23160b; border: 1px solid var(--xmas-gold); color: var(--xmas-gold-light);">
				${escapeHtml(gift.content.badge)}
			</span>
			<h2 id="gift-reveal-title" class="gift-heading" style="color: var(--xmas-gold-light); margin-top: 10px;">
				${escapeHtml(gift.title)}
			</h2>
			<p class="wand-desc">${escapeHtml(gift.content.magicDesc)}</p>

			<div class="wand-stage" id="wand-stage">
				<canvas id="wand-magic-canvas" class="wand-magic-canvas" aria-hidden="true"></canvas>
				<button type="button" class="wand-btn" id="wand-cast-btn" aria-label="마법 지팡이 클릭하기">
					<span class="wand-tip-glow" id="wand-tip-glow" aria-hidden="true"></span>
					<svg class="wand-svg" viewBox="0 0 340 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
						<defs>
							<linearGradient id="wandWood" x1="0%" y1="0%" x2="100%" y2="0%">
								<stop offset="0%" stop-color="#3e2010"/>
								<stop offset="28%" stop-color="#6b3b1e"/>
								<stop offset="70%" stop-color="#4d2813"/>
								<stop offset="100%" stop-color="#2c1509"/>
							</linearGradient>
							<linearGradient id="wandGold" x1="0%" y1="0%" x2="100%" y2="100%">
								<stop offset="0%" stop-color="#fff4c4"/>
								<stop offset="50%" stop-color="#D6AD55"/>
								<stop offset="100%" stop-color="#8a6016"/>
							</linearGradient>
						</defs>
						<!-- Ornate Carved Handle (Harry Potter elder/holly feel) -->
						<path d="M22 64 C16 64 14 50 22 50 L108 52 L108 62 Z" fill="url(#wandWood)" stroke="#1d0d05" stroke-width="1.5"/>
						<circle cx="38" cy="57" r="7" fill="#522c16" stroke="url(#wandGold)" stroke-width="1.5"/>
						<circle cx="58" cy="57" r="6.2" fill="#522c16" stroke="url(#wandGold)" stroke-width="1.5"/>
						<circle cx="77" cy="57" r="5.5" fill="#522c16" stroke="url(#wandGold)" stroke-width="1.5"/>
						<rect x="103" y="49" width="8" height="16" rx="3" fill="url(#wandGold)"/>
						<!-- Tapered Shaft -->
						<path d="M111 52.5 L292 55.5 C295 55.5 295 58.5 292 58.5 L111 61.5 Z" fill="url(#wandWood)" stroke="#1d0d05" stroke-width="1.2"/>
						<!-- Glowing Tip Core -->
						<circle cx="294" cy="57" r="4.5" fill="#fffbe6"/>
					</svg>
				</button>
			</div>

			<div class="wand-usage-box">
				<span class="ticket-usage-label">${escapeHtml(gift.content.howToUseLabel)}</span>
				<p class="wand-usage-text">${escapeHtml(gift.content.howToUse)}</p>
			</div>

			<p class="wand-cast-msg" id="wand-cast-msg" hidden aria-live="polite">${escapeHtml(gift.content.castMessage)}</p>
		</article>
		`;
	}

	if (gift.type === 'replyLetter') {
		const stampLines = escapeHtml(gift.content.stampText || gift.dateLabel).replaceAll('\n', '<br>');
		const savedMsg = customData && typeof customData.message === 'string' ? customData.message.trim() : '';

		if (savedMsg) {
			return `
			<article class="gift-card-frame gift-letter" id="reply-letter-root">
				<div class="letter-top-meta">
					<span class="letter-date-badge">${escapeHtml(gift.dateLabel)}</span>
					<div class="letter-stamp" aria-hidden="true">
						<span>💌</span>
						<span>${stampLines}</span>
					</div>
				</div>
				<h2 id="gift-reveal-title" class="gift-heading">${escapeHtml(gift.content.prompt)}</h2>
				<p class="letter-body">${escapeHtml(savedMsg)}</p>
				<p class="letter-signature">From. 초은 · 선물 보관함에 저장됨 ✓</p>
				<div class="scratch-actions">
					<button type="button" class="scratch-helper-btn" id="reply-edit-btn">편지 수정하기</button>
				</div>
			</article>
			`;
		}

		return `
		<article class="gift-card-frame gift-letter" id="reply-letter-root">
			<div class="letter-top-meta">
				<span class="letter-date-badge">${escapeHtml(gift.dateLabel)}</span>
				<div class="letter-stamp" aria-hidden="true">
					<span>💌</span>
					<span>${stampLines}</span>
				</div>
			</div>
			<h2 id="gift-reveal-title" class="gift-heading">${escapeHtml(gift.content.prompt)}</h2>
			<form id="reply-letter-form" class="reply-letter-form">
				<textarea
					id="reply-letter-input"
					class="reply-letter-input"
					rows="5"
					maxlength="500"
					placeholder="${escapeHtml(gift.content.placeholder)}"
				></textarea>
				<div class="gift-action-row" style="margin-top: 14px;">
					<button type="submit" class="gift-cta-btn">
						<span>💌</span>
						<span>${escapeHtml(gift.content.submitLabel)}</span>
					</button>
				</div>
			</form>
		</article>
		`;
	}

	// Dec 25 Star Finale: 화려한 선물 교환권 티켓
	return `
	<article class="gift-card-frame gift-finale-ticket">
		<div class="finale-ticket-shimmer" aria-hidden="true"></div>
		<div class="finale-ticket-sparkles" aria-hidden="true">
			<span>✦</span><span>★</span><span>✦</span><span>★</span>
		</div>
		<div class="finale-ticket-border">
			<span class="finale-ticket-badge">${escapeHtml(gift.content.badge || 'DECEMBER 25 · FINALE')}</span>
			<p class="finale-ticket-greeting">${escapeHtml(gift.content.headline || '')}</p>
			<div class="finale-ticket-emblem" aria-hidden="true">
				<span>👑</span>
			</div>
			<h2 id="gift-reveal-title" class="finale-ticket-title">${escapeHtml(gift.content.ticketTitle || gift.title)}</h2>
			<div class="finale-ticket-divider" aria-hidden="true"><span>★</span></div>
			<div class="finale-ticket-usage">
				<span class="finale-ticket-usage-label">${escapeHtml(gift.content.howToUseLabel || '사용방법')}</span>
				<p class="finale-ticket-usage-text">${escapeHtml(gift.content.howToUse || '')}</p>
			</div>
			<p class="finale-ticket-footer">${escapeHtml(gift.content.footer || '')}</p>
		</div>
	</article>
	`;
}

export function mountGiftInteractions(gift, container, hooks = {}) {
	if (!gift || !container) return;

	if (gift.type === 'scratch') {
		setupScratchCard(container);
	} else if (gift.type === 'quiz') {
		setupQuizCard(gift, container);
	} else if (gift.type === 'gacha') {
		setupGachaCard(gift, container);
	} else if (gift.type === 'bouquet') {
		setupBouquetCard(gift, container, hooks);
	} else if (gift.type === 'santa') {
		setupSantaCard(gift, container, hooks);
	} else if (gift.type === 'wand') {
		setupWandCard(container);
	} else if (gift.type === 'replyLetter') {
		setupReplyLetterCard(gift, container, hooks);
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

function setupGachaCard(gift, container) {
	const machine = container.querySelector('#gacha-machine');
	const leverBtn = container.querySelector('#gacha-lever-btn');
	const pullCta = container.querySelector('#gacha-pull-cta');
	const capsuleBtn = container.querySelector('#gacha-capsule-btn');
	const openedMsg = container.querySelector('#gacha-opened-msg');
	const questionBanner = container.querySelector('#gacha-question-banner');
	const questionText = container.querySelector('#gacha-question-text');
	const flashOverlay = container.querySelector('#gacha-flash-overlay');
	const resetBtn = container.querySelector('#gacha-reset-btn');
	if (!machine || !leverBtn || !pullCta || !capsuleBtn || !openedMsg || !questionBanner || !questionText || !flashOverlay) {
		return;
	}

	let phase = 'idle'; // idle -> dispensed -> opened

	function pullLever() {
		if (phase !== 'idle') return;
		phase = 'dispensing';
		pullCta.disabled = true;
		leverBtn.disabled = true;

		leverBtn.classList.add('is-pulled');
		machine.classList.add('is-shaking');

		window.setTimeout(() => {
			machine.classList.remove('is-shaking');
			capsuleBtn.hidden = false;
			capsuleBtn.classList.add('is-rolling');
			pullCta.hidden = true;
			phase = 'dispensed';
		}, 620);
	}

	function openCapsule() {
		if (phase !== 'dispensed') return;
		phase = 'opened';
		capsuleBtn.classList.add('is-opened');

		window.setTimeout(() => {
			capsuleBtn.hidden = true;
			openedMsg.hidden = false;

			// 섬광과 함께 문장 교체
			flashOverlay.classList.add('is-flashing');
			window.setTimeout(() => {
				questionText.textContent = gift.content.revealedTitle;
				questionBanner.classList.add('is-perfected');
			}, 220);

			window.setTimeout(() => {
				flashOverlay.classList.remove('is-flashing');
				if (resetBtn) resetBtn.hidden = false;
			}, 750);
		}, 380);
	}

	function resetGacha() {
		phase = 'idle';
		leverBtn.classList.remove('is-pulled');
		leverBtn.disabled = false;
		pullCta.hidden = false;
		pullCta.disabled = false;
		capsuleBtn.hidden = true;
		capsuleBtn.classList.remove('is-rolling', 'is-opened');
		openedMsg.hidden = true;
		questionBanner.classList.remove('is-perfected');
		questionText.textContent = gift.content.initialQuestion;
		if (resetBtn) resetBtn.hidden = true;
	}

	leverBtn.addEventListener('click', pullLever);
	pullCta.addEventListener('click', pullLever);
	capsuleBtn.addEventListener('click', openCapsule);
	resetBtn?.addEventListener('click', resetGacha);
}

function setupBouquetCard(gift, container, hooks) {
	const remakeBtn = container.querySelector('#bouquet-remake-btn');
	if (remakeBtn) {
		remakeBtn.addEventListener('click', () => {
			container.innerHTML = renderGiftHtml(gift, null);
			mountGiftInteractions(gift, container, { ...hooks, customData: null });
		});
		return;
	}

	const grid = container.querySelector('#flower-garden-grid');
	const countEl = container.querySelector('#bouquet-selected-count');
	const makeBtn = container.querySelector('#make-bouquet-btn');
	if (!grid || !countEl || !makeBtn) return;

	const selectedOrder = [];

	function updateCountLabel() {
		if (selectedOrder.length === 0) {
			countEl.textContent = '선택한 꽃: 0송이';
		} else {
			const names = selectedOrder
				.map((id) => gift.content.flowers.find((f) => f.id === id)?.name)
				.filter(Boolean)
				.join(', ');
			countEl.textContent = `선택한 꽃 (${selectedOrder.length}송이): ${names}`;
		}
	}

	grid.querySelectorAll('.flower-tile').forEach((tile) => {
		tile.addEventListener('click', () => {
			const id = tile.dataset.flowerId;
			const idx = selectedOrder.indexOf(id);
			if (idx >= 0) {
				selectedOrder.splice(idx, 1);
				tile.classList.remove('is-selected');
				tile.setAttribute('aria-pressed', 'false');
			} else {
				selectedOrder.push(id);
				tile.classList.add('is-selected');
				tile.setAttribute('aria-pressed', 'true');
			}
			updateCountLabel();
		});
	});

	makeBtn.addEventListener('click', () => {
		if (selectedOrder.length === 0) {
			hooks.onNotify?.('🌸 꽃밭에서 원하는 꽃을 1송이 이상 골라주세요!');
			return;
		}
		const payload = { flowerIds: [...selectedOrder], createdAt: new Date().toISOString() };
		hooks.onSaveCustomData?.(gift.date, payload);
		container.innerHTML = renderGiftHtml(gift, payload);
		mountGiftInteractions(gift, container, { ...hooks, customData: payload });
		hooks.onNotify?.('💐 나만의 꽃다발을 만들어 선물 보관함에 저장했어요!');
	});
}

function setupSantaCard(gift, container, hooks) {
	const retryBtn = container.querySelector('#santa-retry-btn');
	if (retryBtn) {
		retryBtn.addEventListener('click', () => {
			container.innerHTML = renderGiftHtml(gift, null);
			mountGiftInteractions(gift, container, { ...hooks, customData: null });
		});
		return;
	}

	const holdPhase = container.querySelector('#santa-hold-phase');
	const wishPhase = container.querySelector('#santa-wish-phase');
	const palmBtn = container.querySelector('#santa-palm-btn');
	const ringFill = container.querySelector('#santa-ring-fill');
	const evalText = container.querySelector('#santa-eval-text');
	const promptEl = container.querySelector('#santa-prompt');
	const wishForm = container.querySelector('#santa-wish-form');
	const wishInput = container.querySelector('#santa-wish-input');
	if (!holdPhase || !wishPhase || !palmBtn || !ringFill || !evalText || !promptEl || !wishForm || !wishInput) {
		return;
	}

	const HOLD_DURATION_MS = 3000;
	const CIRCUMFERENCE = 2 * Math.PI * 70;
	ringFill.style.strokeDasharray = String(CIRCUMFERENCE);
	ringFill.style.strokeDashoffset = String(CIRCUMFERENCE);

	let holding = false;
	let completedHold = false;
	let startMs = 0;
	let rafId = null;

	function resetVisualHold(releasedEarly) {
		holding = false;
		if (rafId) window.cancelAnimationFrame(rafId);
		rafId = null;
		palmBtn.classList.remove('is-holding');
		ringFill.style.strokeDashoffset = String(CIRCUMFERENCE);
		evalText.textContent = '';
		evalText.style.transform = 'scale(0.85)';
		if (releasedEarly) {
			promptEl.textContent = '3초가 되기 전에 손을 뗐어요! 다시 3초 동안 꾹 올려주세요 🎅';
		}
	}

	function tickHold() {
		if (!holding || completedHold) return;
		const elapsed = performance.now() - startMs;
		const ratio = Math.min(1, elapsed / HOLD_DURATION_MS);

		ringFill.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - ratio));
		const scale = 0.85 + ratio * 0.85; // 0.85 -> 1.70 (3초간 점점 커짐)
		evalText.style.transform = `scale(${scale.toFixed(3)})`;
		evalText.style.opacity = String(0.45 + ratio * 0.55);

		if (ratio >= 1) {
			completedHold = true;
			holding = false;
			holdPhase.hidden = true;
			wishPhase.hidden = false;
			wishInput.focus();
			return;
		}

		rafId = window.requestAnimationFrame(tickHold);
	}

	palmBtn.addEventListener('pointerdown', (e) => {
		if (completedHold) return;
		e.preventDefault();
		holding = true;
		startMs = performance.now();
		palmBtn.setPointerCapture?.(e.pointerId);
		palmBtn.classList.add('is-holding');
		promptEl.textContent = gift.content.holdPrompt;
		evalText.textContent = gift.content.evaluatingText;
		rafId = window.requestAnimationFrame(tickHold);
	});

	const handleRelease = () => {
		if (!holding || completedHold) return;
		resetVisualHold(true);
	};

	palmBtn.addEventListener('pointerup', handleRelease);
	palmBtn.addEventListener('pointercancel', handleRelease);
	palmBtn.addEventListener('contextmenu', (e) => e.preventDefault());

	wishForm.addEventListener('submit', (e) => {
		e.preventDefault();
		const wish = wishInput.value.trim();
		if (!wish) {
			hooks.onNotify?.('✨ 산타에게 빌고 싶은 소원을 한 줄이라도 적어주세요!');
			wishInput.focus();
			return;
		}
		const payload = { wish, savedAt: new Date().toISOString() };
		hooks.onSaveCustomData?.(gift.date, payload);
		container.innerHTML = renderGiftHtml(gift, payload);
		mountGiftInteractions(gift, container, { ...hooks, customData: payload });
		hooks.onNotify?.('🎅 소원이 저장되었어요! 좋은 일이 있기를!');
	});
}

function setupWandCard(container) {
	const root = container.querySelector('#wand-card-root');
	const stage = container.querySelector('#wand-stage');
	const canvas = container.querySelector('#wand-magic-canvas');
	const wandBtn = container.querySelector('#wand-cast-btn');
	const tipGlow = container.querySelector('#wand-tip-glow');
	const castMsg = container.querySelector('#wand-cast-msg');
	if (!root || !stage || !canvas || !wandBtn || !tipGlow || !castMsg) return;

	const ctx = canvas.getContext('2d');
	const particles = [];
	let rafId = null;

	function resizeCanvas() {
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const w = Math.max(260, stage.clientWidth || 340);
		const h = Math.max(150, stage.clientHeight || 165);
		canvas.width = w * dpr;
		canvas.height = h * dpr;
		ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
		return { w, h };
	}

	function spawnMagicBurst() {
		if (!ctx) return;
		const { w, h } = resizeCanvas();
		const stageRect = stage.getBoundingClientRect();
		const tipRect = tipGlow.getBoundingClientRect();
		const originX = tipRect.width ? tipRect.left - stageRect.left + tipRect.width / 2 : w * 0.82;
		const originY = tipRect.height ? tipRect.top - stageRect.top + tipRect.height / 2 : h * 0.5;

		const colors = ['#ffffff', '#fff3b8', '#D6AD55', '#9ee6ff', '#ffd0ea'];
		for (let i = 0; i < 64; i++) {
			const angle = Math.random() * Math.PI * 2;
			const speed = 1.2 + Math.random() * 4.4;
			particles.push({
				x: originX,
				y: originY,
				vx: Math.cos(angle) * speed,
				vy: Math.sin(angle) * speed - 0.5,
				radius: 1.4 + Math.random() * 2.8,
				alpha: 1,
				decay: 0.015 + Math.random() * 0.016,
				color: colors[i % colors.length]
			});
		}

		if (!rafId) {
			const animate = () => {
				const rectW = stage.clientWidth || 340;
				const rectH = stage.clientHeight || 165;
				ctx.clearRect(0, 0, rectW, rectH);

				for (let i = particles.length - 1; i >= 0; i--) {
					const p = particles[i];
					p.x += p.vx;
					p.y += p.vy;
					p.vx *= 0.97;
					p.vy *= 0.97;
					p.alpha -= p.decay;
					if (p.alpha <= 0) {
						particles.splice(i, 1);
						continue;
					}
					ctx.save();
					ctx.globalAlpha = Math.max(0, p.alpha);
					ctx.fillStyle = p.color;
					ctx.shadowColor = p.color;
					ctx.shadowBlur = 10;
					ctx.beginPath();
					ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
					ctx.fill();
					ctx.restore();
				}

				if (particles.length > 0) {
					rafId = window.requestAnimationFrame(animate);
				} else {
					rafId = null;
				}
			};
			rafId = window.requestAnimationFrame(animate);
		}
	}

	wandBtn.addEventListener('click', () => {
		root.classList.remove('is-casting');
		void root.offsetWidth;
		root.classList.add('is-casting');
		castMsg.hidden = false;
		spawnMagicBurst();
	});

	resizeCanvas();
}

function setupReplyLetterCard(gift, container, hooks) {
	const editBtn = container.querySelector('#reply-edit-btn');
	if (editBtn) {
		editBtn.addEventListener('click', () => {
			const currentText = hooks.customData?.message || '';
			container.innerHTML = renderGiftHtml(gift, null);
			const input = container.querySelector('#reply-letter-input');
			if (input) input.value = currentText;
			setupReplyLetterCard(gift, container, { ...hooks, customData: null });
		});
		return;
	}

	const form = container.querySelector('#reply-letter-form');
	const input = container.querySelector('#reply-letter-input');
	if (!form || !input) return;

	form.addEventListener('submit', (e) => {
		e.preventDefault();
		const message = input.value.trim();
		if (!message) {
			hooks.onNotify?.('💌 산타에게 전할 말을 한 줄이라도 적어주세요!');
			input.focus();
			return;
		}
		const payload = { message, savedAt: new Date().toISOString() };
		hooks.onSaveCustomData?.(gift.date, payload);
		container.innerHTML = renderGiftHtml(gift, payload);
		mountGiftInteractions(gift, container, { ...hooks, customData: payload });
		hooks.onNotify?.('💌 산타에게 보내는 편지가 선물 보관함에 저장되었어요!');
	});
}
