import { GIFTS } from '../data/gifts.js';
import { storageService } from '../services/storageService.js';
import { timeService } from '../services/timeService.js';

/**
 * 숨겨진 관리자 테스트 모드
 * - 화면 오른쪽 상단 영역을 1초 이내 간격으로 5회 연속 터치/클릭 시 활성화
 * - 테스트 데이터와 실제 사용자 데이터를 완전히 분리(storageService admin key 사용)
 */

export function createAdminPanel({ onRefreshView, onTestGift, onOpenGiftBox, onNotify }) {
	const secretZone = document.getElementById('admin-secret-zone');
	const banner = document.getElementById('admin-banner');
	const bannerDate = document.getElementById('admin-banner-date');
	const openDrawerBtn = document.getElementById('open-admin-drawer-btn');
	const exitBtn = document.getElementById('exit-admin-btn');

	const modal = document.getElementById('admin-modal');
	const modalBody = document.getElementById('admin-modal-body');
	const closeBtn = document.getElementById('close-admin-modal');

	let tapCount = 0;
	let lastTapMs = 0;
	let isAdminMode = false;

	function updateBanner(kstSnapshot) {
		banner.hidden = !isAdminMode;
		if (isAdminMode && kstSnapshot) {
			bannerDate.textContent = kstSnapshot.kstDate;
		}
	}

	function enterAdminMode() {
		isAdminMode = true;
		storageService.setAdminMode(true);
		onRefreshView();
		onNotify('🛠️ 관리자 테스트 모드가 활성화되었습니다 (실제 데이터와 분리됨)');
		openAdminModal();
	}

	function exitAdminMode() {
		isAdminMode = false;
		timeService.setAdminOverrideDate(null);
		storageService.setAdminMode(false);
		closeAdminModal();
		onRefreshView();
		onNotify('일반 사용자 모드로 돌아왔습니다.');
	}

	function handleSecretTap() {
		const now = performance.now();
		if (now - lastTapMs <= 1000) {
			tapCount += 1;
		} else {
			tapCount = 1;
		}
		lastTapMs = now;

		if (tapCount >= 5) {
			tapCount = 0;
			lastTapMs = 0;
			if (isAdminMode) {
				openAdminModal();
			} else {
				enterAdminMode();
			}
		}
	}

	function renderModalBody() {
		const state = storageService.load();
		const effective = timeService.getEffectiveKstSnapshot(true);

		modalBody.innerHTML = `
			<div class="admin-section">
				<h3>1. 테스트용 날짜 변경 (KST 기준 시뮬레이션)</h3>
				<div class="admin-row">
					<input
						type="date"
						id="admin-date-input"
						class="admin-input"
						min="2026-12-01"
						max="2026-12-31"
						value="${effective.kstDate}"
					/>
					<button type="button" class="admin-btn" id="admin-apply-date">날짜 적용</button>
					<button type="button" class="admin-btn" id="admin-reset-date">실제 서버 날짜로</button>
				</div>
				<div class="admin-row" style="margin-top: 8px;">
					<button type="button" class="admin-btn" data-quick-date="2026-12-06">12/6</button>
					<button type="button" class="admin-btn" data-quick-date="2026-12-07">12/7</button>
					<button type="button" class="admin-btn" data-quick-date="2026-12-08">12/8</button>
					<button type="button" class="admin-btn" data-quick-date="2026-12-09">12/9</button>
					<button type="button" class="admin-btn" data-quick-date="2026-12-10">12/10</button>
					<button type="button" class="admin-btn" data-quick-date="2026-12-25">12/25 (별)</button>
				</div>
			</div>

			<div class="admin-section">
				<h3>2. 모든 날짜 개봉 / 애니메이션 테스트 (12월 6일 ~ 25일)</h3>
				<div class="admin-day-grid">
					${GIFTS.map((g) => {
						const opened = Boolean(state.openedDates[g.date]);
						const clicks = state.clickProgress[g.date] || 0;
						return `
							<button type="button" class="admin-day-chip" data-test-date="${g.date}">
								<strong>12월 ${g.day}일 ${g.isStarFinale ? '⭐' : ''}</strong>
								<span>${opened ? '개봉됨' : `진행 ${clicks}/8`}</span>
							</button>
						`;
					}).join('')}
				</div>
			</div>

			<div class="admin-section">
				<h3>3. 보관함 &amp; 테스트 데이터 관리</h3>
				<div class="admin-row">
					<button type="button" class="admin-btn" id="admin-open-box">테스트 보관함 열기 (${state.giftBox.length}개)</button>
					<button type="button" class="admin-btn admin-btn--danger" id="admin-clear-progress">테스트 진행 상황 초기화</button>
					<button type="button" class="admin-btn admin-btn--danger" id="admin-exit-mode">관리자 모드 종료</button>
				</div>
			</div>
		`;

		const dateInput = document.getElementById('admin-date-input');
		document.getElementById('admin-apply-date').addEventListener('click', () => {
			timeService.setAdminOverrideDate(dateInput.value);
			onRefreshView();
			renderModalBody();
			onNotify(`테스트 날짜가 ${dateInput.value} 로 설정되었습니다.`);
		});

		document.getElementById('admin-reset-date').addEventListener('click', () => {
			timeService.setAdminOverrideDate(null);
			onRefreshView();
			renderModalBody();
			onNotify('실제 서버 날짜 기준으로 복귀했습니다.');
		});

		modalBody.querySelectorAll('[data-quick-date]').forEach((btn) => {
			btn.addEventListener('click', () => {
				const d = btn.dataset.quickDate;
				timeService.setAdminOverrideDate(d);
				onRefreshView();
				renderModalBody();
				onNotify(`테스트 날짜가 ${d} 로 변경되었습니다.`);
			});
		});

		modalBody.querySelectorAll('[data-test-date]').forEach((btn) => {
			btn.addEventListener('click', () => {
				const date = btn.dataset.testDate;
				// 테스트 재실행을 위해 해당 날짜 진행도를 초기화하고 애니메이션 실행
				storageService.resetSingleDateAdmin(date);
				closeAdminModal();
				onRefreshView();
				onTestGift(date);
			});
		});

		document.getElementById('admin-open-box').addEventListener('click', () => {
			closeAdminModal();
			onOpenGiftBox();
		});

		document.getElementById('admin-clear-progress').addEventListener('click', () => {
			storageService.resetAdminTestData();
			timeService.setAdminOverrideDate(null);
			onRefreshView();
			renderModalBody();
			onNotify('관리자 테스트 진행 상황이 초기화되었습니다.');
		});

		document.getElementById('admin-exit-mode').addEventListener('click', exitAdminMode);
	}

	function openAdminModal() {
		if (!isAdminMode) return;
		renderModalBody();
		modal.hidden = false;
	}

	function closeAdminModal() {
		modal.hidden = true;
	}

	secretZone.addEventListener('click', handleSecretTap);
	openDrawerBtn.addEventListener('click', openAdminModal);
	exitBtn.addEventListener('click', exitAdminMode);
	closeBtn.addEventListener('click', closeAdminModal);
	modal.addEventListener('click', (e) => {
		if (e.target === modal) closeAdminModal();
	});

	return {
		isActive: () => isAdminMode,
		updateBanner,
		isModalOpen: () => !modal.hidden,
		closeModal: closeAdminModal
	};
}
