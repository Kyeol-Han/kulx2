import { storageService } from '../services/storageService.js';

/**
 * 일반 날짜(12월 6일 ~ 24일) 8회 클릭 선물 봉투 개봉 모달
 */

const STAGE_MESSAGES = [
	'봉투를 8번 두드려서 열어보세요!',
	'1/8 · 봉투 입구가 살짝 열렸어요',
	'2/8 · 안쪽이 조금 보이기 시작해요',
	'3/8 · 봉투가 더 넓게 벌어졌어요',
	'4/8 · 봉투 안에서 따뜻한 빛이 비쳐요 ✨',
	'5/8 · 봉투가 절반 이상 열렸어요!',
	'6/8 · 선물의 실루엣이 살짝 보여요 👀',
	'7/8 · 거의 다 열렸어요! 마지막 한 번!',
	'8/8 · 짜잔! 선물이 공개됩니다 🎉'
];

export function createEnvelopeModal({ onCompleteGift, onStateChange }) {
	const modal = document.getElementById('envelope-modal');
	const stage = document.getElementById('envelope-stage');
	const closeBtn = document.getElementById('close-envelope-modal');

	let currentGift = null;
	let currentClicks = 0;
	let isFinishing = false;

	function render(gift, clicks) {
		const dotsHtml = Array.from({ length: 8 }, (_, idx) => {
			const filled = idx < clicks ? 'is-filled' : '';
			return `<span class="click-dot ${filled}" aria-hidden="true"></span>`;
		}).join('');

		stage.innerHTML = `
			<h2 id="envelope-modal-title" class="envelope-title">${gift.dateLabel}의 선물 봉투</h2>
			<p class="envelope-subtitle">봉투를 8번 클릭하면 오늘의 선물이 열려요</p>

			<div class="unbox-arena">
				<div class="click-orbit" aria-hidden="true">
					<span class="click-tag click-tag--1">click!</span>
					<span class="click-tag click-tag--2">click</span>
					<span class="click-tag click-tag--3">click!</span>
				</div>

				<button
					type="button"
					class="big-envelope-btn"
					id="big-envelope-btn"
					data-stage="${clicks}"
					aria-label="${gift.dateLabel} 선물 봉투 열기 (${clicks}/8)"
				>
					<span class="env-aura" aria-hidden="true"></span>
					<span class="env-body">
						<span class="env-inner-cavity">
							<span class="env-inner-light"></span>
							<span class="env-gift-silhouette" aria-hidden="true">${gift.previewIcon || '🎁'}</span>
						</span>
						<span class="env-pocket-front"></span>
						<span class="env-flap"></span>
						<span class="env-wax-seal">${gift.day}</span>
					</span>
				</button>
			</div>

			<div class="click-progress" aria-label="개봉 진행도 ${clicks}/8">
				${dotsHtml}
			</div>
			<p class="click-status-text" id="click-status-text">${STAGE_MESSAGES[clicks]}</p>
		`;

		const bigBtn = document.getElementById('big-envelope-btn');
		bigBtn.addEventListener('click', handleTap);
	}

	function handleTap() {
		if (!currentGift || isFinishing) return;
		if (currentClicks >= 8) return;

		currentClicks += 1;
		storageService.setClickProgress(currentGift.date, currentClicks, currentGift.date);
		onStateChange?.();

		const bigBtn = document.getElementById('big-envelope-btn');
		const statusText = document.getElementById('click-status-text');
		const dots = stage.querySelectorAll('.click-dot');

		if (bigBtn) {
			bigBtn.dataset.stage = String(currentClicks);
			bigBtn.setAttribute('aria-label', `${currentGift.dateLabel} 선물 봉투 열기 (${currentClicks}/8)`);
			bigBtn.classList.remove('is-tapped');
			void bigBtn.offsetWidth;
			bigBtn.classList.add('is-tapped');
		}

		dots.forEach((dot, idx) => {
			dot.classList.toggle('is-filled', idx < currentClicks);
		});

		if (statusText) {
			statusText.textContent = STAGE_MESSAGES[currentClicks];
		}

		if (currentClicks >= 8) {
			isFinishing = true;
			const completedGift = currentGift;
			window.setTimeout(() => {
				close({ clearActive: false });
				onCompleteGift(completedGift);
				isFinishing = false;
			}, 700);
		}
	}

	function open(gift, initialClicks = 0) {
		currentGift = gift;
		currentClicks = Math.max(0, Math.min(7, initialClicks));
		isFinishing = false;
		storageService.setClickProgress(gift.date, currentClicks, gift.date);
		render(gift, currentClicks);
		modal.hidden = false;
		onStateChange?.();
	}

	function close({ clearActive = true } = {}) {
		modal.hidden = true;
		if (clearActive && currentGift && currentClicks < 8) {
			storageService.setActiveUnboxingDate(null);
			onStateChange?.();
		}
		currentGift = null;
	}

	closeBtn.addEventListener('click', () => close({ clearActive: true }));
	modal.addEventListener('click', (e) => {
		if (e.target === modal) close({ clearActive: true });
	});

	return {
		open,
		close,
		isOpen: () => !modal.hidden
	};
}
