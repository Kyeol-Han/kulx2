import { GIFT_BY_DATE } from '../data/gifts.js';

/**
 * 선물 보관함 모달
 * - 개봉 완료된 선물만 날짜순(12/6 -> 12/25)으로 표시합니다.
 * - 보관함에서 다시 확인해도 개봉 횟수나 날짜 제한에 영향을 주지 않습니다.
 */

function escapeHtml(text) {
	return String(text)
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');
}

export function createGiftBoxModal({ onSelectGift }) {
	const modal = document.getElementById('gift-box-modal');
	const body = document.getElementById('gift-box-body');
	const closeBtn = document.getElementById('close-gift-box');

	function open(openedGiftDates, customGiftData = {}) {
		const sortedDates = [...openedGiftDates].sort();
		const gifts = sortedDates.map((d) => GIFT_BY_DATE[d]).filter(Boolean);

		if (gifts.length === 0) {
			body.innerHTML = `
				<div class="gift-box-empty">
					<div style="font-size: 2.2rem; margin-bottom: 10px;">🎁</div>
					아직 열어본 선물이 없어요.<br>
					오늘 날짜의 반짝이는 선물 봉투를 열어 첫 선물을 모아보세요!
				</div>
			`;
		} else {
			body.innerHTML = `
				<div class="gift-box-grid">
					${gifts
						.map((gift) => {
							const custom = customGiftData[gift.date];
							let summaryText = gift.summary;
							if (gift.type === 'bouquet' && custom && Array.isArray(custom.flowerIds) && custom.flowerIds.length > 0) {
								summaryText = `초은이가 고른 ${custom.flowerIds.length}송이의 꽃으로 만든 나만의 꽃다발 💐`;
							} else if (gift.type === 'santa' && custom && typeof custom.wish === 'string' && custom.wish.trim()) {
								summaryText = `저장된 소원: “${custom.wish.trim()}” ✨`;
							} else if (gift.type === 'replyLetter' && custom && typeof custom.message === 'string' && custom.message.trim()) {
								summaryText = `산타에게 쓴 편지: “${custom.message.trim()}” 💌`;
							}
							return `
						<button type="button" class="box-item-card" data-gift-date="${gift.date}">
							<div class="box-item-top">
								<span class="box-item-date">${escapeHtml(gift.dateLabel)}</span>
								<span class="box-item-preview" aria-hidden="true">${gift.previewIcon}</span>
							</div>
							<h3 class="box-item-title">${escapeHtml(gift.title)}</h3>
							<p class="box-item-summary">${escapeHtml(summaryText)}</p>
						</button>
					`;
						})
						.join('')}
				</div>
			`;

			body.querySelectorAll('.box-item-card').forEach((card) => {
				card.addEventListener('click', () => {
					const gift = GIFT_BY_DATE[card.dataset.giftDate];
					if (gift) {
						close();
						onSelectGift(gift);
					}
				});
			});
		}

		modal.hidden = false;
	}

	function close() {
		modal.hidden = true;
	}

	closeBtn.addEventListener('click', close);
	modal.addEventListener('click', (e) => {
		if (e.target === modal) close();
	});

	return {
		open,
		close,
		isOpen: () => !modal.hidden
	};
}
