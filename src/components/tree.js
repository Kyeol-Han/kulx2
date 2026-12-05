import { GIFTS, TREE_POSITIONS } from '../data/gifts.js';
import { resolveGiftStatus } from '../services/timeService.js';

/**
 * 입체적인 전나무 SVG와 19개의 날짜 봉투(지난 날은 오너먼트 변환) + 25일 별 오너먼트 렌더링
 */

const TREE_SVG = `
<svg class="tree-svg" viewBox="0 0 680 820" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
	<defs>
		<radialGradient id="treeGlow" cx="50%" cy="44%" r="52%">
			<stop offset="0%" stop-color="#f3dc9b" stop-opacity="0.22"/>
			<stop offset="65%" stop-color="#174B35" stop-opacity="0.06"/>
			<stop offset="100%" stop-color="#0b261b" stop-opacity="0"/>
		</radialGradient>
		<linearGradient id="boughLight" x1="0%" y1="0%" x2="100%" y2="100%">
			<stop offset="0%" stop-color="#2a7a56"/>
			<stop offset="55%" stop-color="#174B35"/>
			<stop offset="100%" stop-color="#0b2b1d"/>
		</linearGradient>
		<linearGradient id="boughDeep" x1="0%" y1="0%" x2="0%" y2="100%">
			<stop offset="0%" stop-color="#1f6143"/>
			<stop offset="100%" stop-color="#092318"/>
		</linearGradient>
		<linearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
			<stop offset="0%" stop-color="#3c2214"/>
			<stop offset="50%" stop-color="#5d3822"/>
			<stop offset="100%" stop-color="#2e190e"/>
		</linearGradient>
		<linearGradient id="garlandGold" x1="0%" y1="0%" x2="100%" y2="0%">
			<stop offset="0%" stop-color="#a67c2e"/>
			<stop offset="50%" stop-color="#f5df9c"/>
			<stop offset="100%" stop-color="#a67c2e"/>
		</linearGradient>
	</defs>

	<!-- Ambient halo behind tree -->
	<ellipse cx="340" cy="400" rx="310" ry="360" fill="url(#treeGlow)"/>

	<!-- Tree Trunk & Snow Skirt -->
	<ellipse cx="340" cy="762" rx="195" ry="28" fill="#FFFDF7" fill-opacity="0.12"/>
	<ellipse cx="340" cy="756" rx="135" ry="18" fill="#FFFDF7" fill-opacity="0.22"/>
	<rect x="308" y="675" width="64" height="84" rx="8" fill="url(#trunkGrad)"/>

	<!-- Tier 5 (Bottom Full Tier) -->
	<path d="M340 430 C250 515 150 615 72 694 C135 712 205 696 248 708 C295 722 325 718 340 718 C355 718 385 722 432 708 C475 696 545 712 608 694 C530 615 430 515 340 430Z" fill="url(#boughDeep)"/>
	<path d="M340 442 C258 518 166 606 96 676 C160 692 220 676 265 692 C310 704 370 704 415 692 C460 676 520 692 584 676 C514 606 422 518 340 442Z" fill="url(#boughLight)"/>

	<!-- Tier 4 -->
	<path d="M340 325 C265 405 180 495 108 575 C168 590 222 574 266 588 C308 600 372 600 414 588 C458 574 512 590 572 575 C500 495 415 405 340 325Z" fill="url(#boughDeep)"/>
	<path d="M340 335 C270 408 192 488 128 560 C184 574 235 558 276 572 C318 584 362 584 404 572 C445 558 496 574 552 560 C488 488 410 408 340 335Z" fill="url(#boughLight)"/>

	<!-- Tier 3 -->
	<path d="M340 225 C280 295 212 375 152 454 C205 466 250 454 288 466 C322 476 358 476 392 466 C430 454 475 466 528 454 C468 375 400 295 340 225Z" fill="url(#boughDeep)"/>
	<path d="M340 236 C284 300 224 370 170 440 C218 452 260 440 296 452 C328 460 352 460 384 452 C420 440 462 452 510 440 C456 370 396 300 340 236Z" fill="url(#boughLight)"/>

	<!-- Tier 2 -->
	<path d="M340 138 C295 198 242 266 196 334 C240 345 276 334 308 344 C330 352 350 352 372 344 C404 334 440 345 484 334 C438 266 385 198 340 138Z" fill="url(#boughDeep)"/>
	<path d="M340 148 C298 202 252 262 212 322 C252 332 284 322 314 332 C332 338 348 338 366 332 C396 322 428 332 468 322 C428 262 382 202 340 148Z" fill="url(#boughLight)"/>

	<!-- Tier 1 (Top Crown) -->
	<path d="M340 62 C310 116 270 172 238 228 C275 238 308 228 340 234 C372 228 405 238 442 228 C410 172 370 116 340 62Z" fill="url(#boughLight)"/>

	<!-- Golden Garlands -->
	<path d="M254 218 Q340 256 426 218" stroke="url(#garlandGold)" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="2 8" opacity="0.85"/>
	<path d="M214 318 Q340 374 466 318" stroke="url(#garlandGold)" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9" opacity="0.85"/>
	<path d="M172 436 Q340 506 508 436" stroke="url(#garlandGold)" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="2 10" opacity="0.85"/>
	<path d="M132 556 Q340 638 548 556" stroke="url(#garlandGold)" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 11" opacity="0.85"/>
	<path d="M102 672 Q340 742 578 672" stroke="url(#garlandGold)" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12" opacity="0.8"/>

	<!-- Decorative Pinecones & Holly Berries -->
	<g opacity="0.9">
		<circle cx="290" cy="245" r="4" fill="#B82025"/>
		<circle cx="299" cy="249" r="3.5" fill="#d94146"/>
		<circle cx="404" cy="346" r="4" fill="#B82025"/>
		<circle cx="413" cy="350" r="3.5" fill="#d94146"/>
		<circle cx="222" cy="482" r="4.5" fill="#B82025"/>
		<circle cx="231" cy="487" r="3.8" fill="#d94146"/>
		<circle cx="478" cy="596" r="4.5" fill="#B82025"/>
		<circle cx="488" cy="600" r="3.8" fill="#d94146"/>
	</g>

	<!-- Warm Twinkling Fairy Dots on Tree -->
	<g fill="#f7e7b4">
		<circle cx="315" cy="184" r="3"/>
		<circle cx="372" cy="202" r="2.8"/>
		<circle cx="268" cy="312" r="3.2"/>
		<circle cx="422" cy="306" r="3"/>
		<circle cx="204" cy="422" r="3.2"/>
		<circle cx="342" cy="402" r="3.4"/>
		<circle cx="465" cy="420" r="3.2"/>
		<circle cx="156" cy="542" r="3.5"/>
		<circle cx="292" cy="534" r="3.2"/>
		<circle cx="395" cy="538" r="3.2"/>
		<circle cx="520" cy="540" r="3.5"/>
		<circle cx="148" cy="656" r="3.6"/>
		<circle cx="264" cy="662" r="3.4"/>
		<circle cx="422" cy="660" r="3.4"/>
		<circle cx="536" cy="654" r="3.6"/>
	</g>

	<!-- Gift Boxes Under the Tree -->
	<g>
		<rect x="206" y="716" width="52" height="40" rx="5" fill="#B82025" stroke="#D6AD55" stroke-width="2"/>
		<rect x="229" y="716" width="7" height="40" fill="#D6AD55"/>
		<rect x="418" y="720" width="58" height="38" rx="5" fill="#174B35" stroke="#D6AD55" stroke-width="2"/>
		<rect x="443" y="720" width="8" height="38" fill="#D6AD55"/>
		<rect x="266" y="728" width="42" height="30" rx="4" fill="#D6AD55" stroke="#FFFDF7" stroke-width="1.5"/>
		<rect x="284" y="728" width="6" height="30" fill="#B82025"/>
	</g>
</svg>
`;

const STAR_SVG = `
<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
	<defs>
		<linearGradient id="starGoldGrad" x1="20%" y1="10%" x2="80%" y2="90%">
			<stop offset="0%" stop-color="#fff8d6"/>
			<stop offset="45%" stop-color="#f3dc9b"/>
			<stop offset="80%" stop-color="#D6AD55"/>
			<stop offset="100%" stop-color="#9b6e19"/>
		</linearGradient>
	</defs>
	<polygon
		points="50,6 61,35 93,36 68,56 77,88 50,69 23,88 32,56 7,36 39,35"
		fill="url(#starGoldGrad)"
		stroke="#FFFDF7"
		stroke-width="2.2"
		stroke-linejoin="round"
	/>
</svg>
`;

export function renderTree({ todayKst, openedDates, isAdminMode, onGiftClick }) {
	const wrapper = document.getElementById('tree-wrapper');
	if (!wrapper) return;

	wrapper.innerHTML = `${TREE_SVG}<div class="ornaments-layer" id="ornaments-layer"></div>`;
	const layer = document.getElementById('ornaments-layer');

	for (const gift of GIFTS) {
		const pos = TREE_POSITIONS[gift.day];
		const status = resolveGiftStatus(gift.date, todayKst, openedDates);
		const isOpened = Boolean(openedDates[gift.date]);

		if (gift.isStarFinale) {
			const starBtn = document.createElement('button');
			starBtn.type = 'button';
			const starAvailable = status === 'AVAILABLE' || isAdminMode;
			starBtn.className = `tree-star-btn ${starAvailable ? 'tree-star-btn--available' : ''} ${isOpened ? 'tree-star-btn--opened' : ''}`;
			starBtn.dataset.date = gift.date;
			starBtn.setAttribute('aria-label', `12월 25일 크리스마스 별 (${status})`);
			starBtn.innerHTML = `
				<span class="tree-star-btn__halo" aria-hidden="true"></span>
				${STAR_SVG}
				<span class="tree-star-btn__day">25</span>
			`;
			starBtn.addEventListener('click', () => onGiftClick(gift, status));
			layer.appendChild(starBtn);
			continue;
		}

		const btn = document.createElement('button');
		btn.type = 'button';
		btn.className = `tree-node tree-node--${status.toLowerCase()}`;
		btn.style.left = `${pos.x}%`;
		btn.style.top = `${pos.y}%`;
		btn.dataset.date = gift.date;
		btn.dataset.status = status;

		if (status === 'EXPIRED' || status === 'OPENED') {
			// 오픈 완료된 선물 및 날짜가 지난 봉투는 랜덤 크리스마스 오너먼트로 변신!
			const ornamentMeta = openedDates[gift.date];
			const ornamentStyle = (ornamentMeta && ornamentMeta.ornamentStyle) || pos.ornamentStyle || 'red';
			const ariaState = isOpened ? '열어본 선물 오너먼트 (다시 보기 가능)' : '지나간 날의 크리스마스 오너먼트';
			btn.setAttribute('aria-label', `12월 ${gift.day}일 ${ariaState}`);
			btn.innerHTML = `
				<span class="tree-ornament tree-ornament--${ornamentStyle}" style="animation-delay: -${(gift.day % 5) * 0.6}s">
					<span class="tree-ornament__body">${gift.day}</span>
				</span>
				${isOpened ? '<span class="node-check-pip" title="보관함에 저장됨">✓</span>' : ''}
			`;
		} else {
			const statusLabel =
				status === 'AVAILABLE'
					? '오늘 열 수 있는 선물 봉투'
					: '아직 열 수 없는 잠긴 봉투';
			btn.setAttribute('aria-label', `12월 ${gift.day}일 ${statusLabel}`);

			btn.innerHTML = `
				<span class="mini-envelope">
					<span class="mini-envelope__seal">${gift.day}</span>
				</span>
				${status === 'LOCKED' && !isAdminMode ? '<span class="node-lock-pip" aria-hidden="true">🔒</span>' : ''}
				${status === 'AVAILABLE' ? '<span class="node-sparkle" aria-hidden="true">✦</span>' : ''}
			`;
		}

		btn.addEventListener('click', () => onGiftClick(gift, status));
		layer.appendChild(btn);
	}
}
