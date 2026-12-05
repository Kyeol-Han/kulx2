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
