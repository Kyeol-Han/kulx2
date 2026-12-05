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
