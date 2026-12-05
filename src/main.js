import { GIFT_BY_DATE } from './data/gifts.js';
import { timeService } from './services/timeService.js';
import { storageService } from './services/storageService.js';
import { initAmbientEffects } from './components/ambientCanvas.js';
import { setupEntrance } from './components/entrance.js';
import { renderTree } from './components/tree.js';
import { createEnvelopeModal } from './components/envelopeModal.js';
import { createStarFinale } from './components/starFinale.js';
import { createGiftBoxModal } from './components/giftBoxModal.js';
import { renderGiftHtml, mountGiftInteractions } from './components/giftRenderer.js';
import { createAdminPanel } from './components/adminPanel.js';

/**
 * Cho's Advent Calendar — 메인 애플리케이션 오케스트레이터
 */

const toastContainer = document.getElementById('toast-container');
const kstClockEl = document.getElementById('kst-clock');
const giftBoxBtn = document.getElementById('gift-box-btn');
const giftBoxCountEl = document.getElementById('gift-box-count');

const giftRevealModal = document.getElementById('gift-reveal-modal');
const giftRevealContent = document.getElementById('gift-reveal-content');
const closeGiftRevealBtn = document.getElementById('close-gift-reveal');

function showToast(message) {
	if (!toastContainer) return;
	const toast = document.createElement('div');
	toast.className = 'toast';
	toast.textContent = message;
	toastContainer.appendChild(toast);

	window.setTimeout(() => {
		toast.classList.add('toast--fade');
		window.setTimeout(() => toast.remove(), 350);
	}, 2700);
}

function closeGiftReveal() {
	giftRevealModal.hidden = true;
}

closeGiftRevealBtn.addEventListener('click', closeGiftReveal);
giftRevealModal.addEventListener('click', (e) => {
	if (e.target === giftRevealModal) closeGiftReveal();
});

async function bootstrap() {
	initAmbientEffects();
	await Promise.all([timeService.syncWithServer(), storageService.syncUserFromServer()]);

	let lastRenderedDate = null;

	function openGiftReveal(gift) {
		const state = storageService.load();
		const customData = state.customGiftData[gift.date] || null;
		giftRevealContent.innerHTML = renderGiftHtml(gift, customData);
		giftRevealModal.hidden = false;
		mountGiftInteractions(gift, giftRevealContent, {
			customData,
			onNotify: showToast,
			onSaveCustomData: (date, payload) => {
				storageService.setCustomGiftData(date, payload);
				storageService.completeGiftOpen(date);
				refreshAll();
			}
		});
	}

	const envelopeModal = createEnvelopeModal({
		onCompleteGift: (gift) => {
			storageService.completeGiftOpen(gift.date);
			refreshAll();
			openGiftReveal(gift);
			showToast(`🎁 ${gift.dateLabel}의 선물 '${gift.title}'이 선물 보관함에 저장되었어요!`);
		},
		onStateChange: () => {
			refreshHeaderCounts();
		}
	});

	const starFinale = createStarFinale({
		onCompleteFinale: (starGift) => {
			storageService.completeGiftOpen(starGift.date);
			refreshAll();
			openGiftReveal(starGift);
			showToast('🌟 Merry Christmas! 마지막 별의 선물이 보관함에 저장되었어요!');
		}
	});

	const giftBoxModal = createGiftBoxModal({
		onSelectGift: (gift) => {
			openGiftReveal(gift);
		}
	});

	const adminPanel = createAdminPanel({
		onRefreshView: () => refreshAll(),
		onTestGift: (date) => {
			const gift = GIFT_BY_DATE[date];
			if (!gift) return;
			if (gift.isStarFinale) {
				starFinale.play(gift);
			} else {
				const state = storageService.load();
				envelopeModal.open(gift, state.clickProgress[gift.date] || 0);
			}
		},
		onOpenGiftBox: () => {
			const state = storageService.load();
			giftBoxModal.open(state.giftBox, state.customGiftData);
		},
		onNotify: showToast
	});

	function refreshHeaderCounts() {
		const state = storageService.load();
		giftBoxCountEl.textContent = String(state.giftBox.length);
	}

	function refreshAll() {
		const isAdmin = adminPanel.isActive();
		const snapshot = timeService.getEffectiveKstSnapshot(isAdmin);
		const state = storageService.load();

		lastRenderedDate = snapshot.kstDate;
		if (kstClockEl) {
			const sourceTag = snapshot.isOverridden
				? '테스트 날짜'
				: snapshot.source === 'server'
					? '서버 시간 동기화'
					: 'KST';
			kstClockEl.textContent = `${snapshot.fullLabel} · ${sourceTag}`;
		}

		giftBoxCountEl.textContent = String(state.giftBox.length);
		adminPanel.updateBanner(snapshot);

		renderTree({
			todayKst: snapshot.kstDate,
			openedDates: state.openedDates,
			isAdminMode: isAdmin,
			onGiftClick: handleTreeNodeClick
		});
	}

	function handleTreeNodeClick(gift, status) {
		const isAdmin = adminPanel.isActive();
		const state = storageService.load();

		if (gift.isStarFinale) {
			if (status === 'AVAILABLE' || isAdmin) {
				if (state.openedDates[gift.date] && !isAdmin) {
					openGiftReveal(gift);
					return;
				}
				starFinale.play(gift);
				return;
			}
			if (status === 'EXPIRED') {
				if (state.openedDates[gift.date]) {
					openGiftReveal(gift);
				} else {
					showToast('12월 25일 별 오너먼트 기간이 지났어요. 열어본 선물은 보관함에서 볼 수 있어요.');
				}
				return;
			}
			showToast('✨ 12월 25일 크리스마스에 트리 꼭대기의 별이 빛나며 열려요!');
			return;
		}

		// 일반 날짜 (12월 6일 ~ 24일)
		if (status === 'AVAILABLE' || isAdmin) {
			if (state.openedDates[gift.date] && !isAdmin) {
				showToast(`${gift.dateLabel} 선물은 이미 열어보았어요! 선물 보관함에서 다시 볼 수 있어요.`);
				openGiftReveal(gift);
				return;
			}
			const savedClicks = state.clickProgress[gift.date] || 0;
			envelopeModal.open(gift, savedClicks >= 8 ? 0 : savedClicks);
			return;
		}

		if (status === 'OPENED') {
			openGiftReveal(gift);
			return;
		}

		if (status === 'EXPIRED') {
			if (state.openedDates[gift.date]) {
				showToast(`${gift.dateLabel}의 기억이 담긴 오너먼트예요. 보관함에서 다시 열어볼 수 있어요!`);
				giftBoxModal.open(state.giftBox, state.customGiftData);
			} else {
				showToast(`${gift.dateLabel}은 날짜가 지나 새로운 오너먼트로 변했어요.`);
			}
			return;
		}

		// LOCKED (미래 날짜)
		showToast(`🔒 ${gift.dateLabel} 00:00 (KST)에 열 수 있어요. 조금만 기다려 주세요!`);
	}

	function restorePendingUnboxing() {
		const isAdmin = adminPanel.isActive();
		const snapshot = timeService.getEffectiveKstSnapshot(isAdmin);
		const state = storageService.load();

		if (!state.activeUnboxingDate) return;
		const gift = GIFT_BY_DATE[state.activeUnboxingDate];
		if (!gift || gift.isStarFinale) return;

		const clicks = state.clickProgress[gift.date] || 0;
		const canResume = !state.openedDates[gift.date] && (gift.date === snapshot.kstDate || isAdmin);
		if (canResume && clicks > 0 && clicks < 8) {
			envelopeModal.open(gift, clicks);
			showToast(`지난번에 ${clicks}/8까지 열어보던 봉투를 이어서 열어볼게요!`);
		} else if (gift.date !== snapshot.kstDate && !isAdmin) {
			storageService.setActiveUnboxingDate(null);
		}
	}

	giftBoxBtn.addEventListener('click', () => {
		const state = storageService.load();
		giftBoxModal.open(state.giftBox, state.customGiftData);
	});

	window.addEventListener('keydown', (e) => {
		if (e.key !== 'Escape') return;
		if (!giftRevealModal.hidden) closeGiftReveal();
		else if (giftBoxModal.isOpen()) giftBoxModal.close();
		else if (envelopeModal.isOpen()) envelopeModal.close({ clearActive: true });
		else if (adminPanel.isModalOpen()) adminPanel.closeModal();
	});

	// 주기적으로 서버 KST 시간 동기화 & 자정(00:00) 자동 날짜 전환 체크
	window.setInterval(async () => {
		await timeService.syncWithServer();
		const snap = timeService.getEffectiveKstSnapshot(adminPanel.isActive());
		if (snap.kstDate !== lastRenderedDate) {
			refreshAll();
			showToast(`🎄 날짜가 변경되어 ${snap.month}월 ${snap.day}일 트리로 업데이트되었어요!`);
		} else if (kstClockEl) {
			const sourceTag = snap.isOverridden
				? '테스트 날짜'
				: snap.source === 'server'
					? '서버 시간 동기화'
					: 'KST';
			kstClockEl.textContent = `${snap.fullLabel} · ${sourceTag}`;
		}
	}, 30000);

	document.addEventListener('visibilitychange', async () => {
		if (document.visibilityState === 'visible') {
			await timeService.syncWithServer();
			if (!adminPanel.isActive()) {
				await storageService.syncUserFromServer();
			}
			refreshAll();
		}
	});

	const initialState = storageService.load();
	refreshAll();

	setupEntrance({
		hasEnteredBefore: initialState.hasEntered,
		onEnterComplete: () => {
			storageService.markEntered();
			refreshAll();
			restorePendingUnboxing();
		}
	});
}

bootstrap();
