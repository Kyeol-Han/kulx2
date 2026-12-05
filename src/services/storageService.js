/**
 * 데이터 저장 및 복원 서비스
 * - 일반 사용자 데이터와 관리자 테스트 데이터를 완전히 분리된 키에 저장합니다.
 * - 추후 클라우드/백엔드 동기화로 확장하기 쉽도록 스키마 버전 및 직렬화 레이어를 분리했습니다.
 */

const USER_STORAGE_KEY = 'chos_advent_calendar_user_v1';
const ADMIN_STORAGE_KEY = 'chos_advent_calendar_admin_v1';

function createEmptyState() {
	return {
		version: 1,
		hasEntered: false,
		firstEnteredAt: null,
		lastActivityAt: null,
		openedDates: {},
		clickProgress: {},
		giftBox: [],
		activeUnboxingDate: null,
		customGiftData: {}
	};
}

function sanitizeState(raw) {
	const base = createEmptyState();
	if (!raw || typeof raw !== 'object') return base;

	base.hasEntered = Boolean(raw.hasEntered);
	base.firstEnteredAt = typeof raw.firstEnteredAt === 'string' ? raw.firstEnteredAt : null;
	base.lastActivityAt = typeof raw.lastActivityAt === 'string' ? raw.lastActivityAt : null;

	if (raw.openedDates && typeof raw.openedDates === 'object' && !Array.isArray(raw.openedDates)) {
		for (const [date, meta] of Object.entries(raw.openedDates)) {
			if (/^\d{4}-\d{2}-\d{2}$/.test(date) && meta && typeof meta === 'object') {
				base.openedDates[date] = {
					openedAt: typeof meta.openedAt === 'string' ? meta.openedAt : new Date().toISOString(),
					giftId: typeof meta.giftId === 'string' ? meta.giftId : date
				};
			}
		}
	}

	if (raw.clickProgress && typeof raw.clickProgress === 'object' && !Array.isArray(raw.clickProgress)) {
		for (const [date, count] of Object.entries(raw.clickProgress)) {
			if (/^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isInteger(count) && count >= 0 && count <= 8) {
				base.clickProgress[date] = count;
			}
		}
	}

	if (Array.isArray(raw.giftBox)) {
		const validDates = new Set(
			raw.giftBox.filter((d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d))
		);
		for (const openedDate of Object.keys(base.openedDates)) {
			validDates.add(openedDate);
		}
		base.giftBox = Array.from(validDates).sort();
	} else {
		base.giftBox = Object.keys(base.openedDates).sort();
	}

	base.activeUnboxingDate =
		typeof raw.activeUnboxingDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.activeUnboxingDate)
			? raw.activeUnboxingDate
			: null;

	if (raw.customGiftData && typeof raw.customGiftData === 'object' && !Array.isArray(raw.customGiftData)) {
		for (const [date, payload] of Object.entries(raw.customGiftData)) {
			if (/^\d{4}-\d{2}-\d{2}$/.test(date) && payload && typeof payload === 'object') {
				base.customGiftData[date] = payload;
			}
		}
	}

	return base;
}

class StorageService {
	constructor() {
		this.isAdminMode = false;
	}

	setAdminMode(enabled) {
		this.isAdminMode = Boolean(enabled);
	}

	getActiveKey() {
		return this.isAdminMode ? ADMIN_STORAGE_KEY : USER_STORAGE_KEY;
	}

	load() {
		try {
			const rawText = window.localStorage.getItem(this.getActiveKey());
			if (!rawText) return createEmptyState();
			return sanitizeState(JSON.parse(rawText));
		} catch {
			// 손상된 데이터가 있어도 앱이 멈추지 않도록 안전한 기본 상태 반환
			return createEmptyState();
		}
	}

	save(nextState) {
		const sanitized = sanitizeState({
			...nextState,
			lastActivityAt: new Date().toISOString()
		});
		try {
			window.localStorage.setItem(this.getActiveKey(), JSON.stringify(sanitized));
		} catch {
			// 저장 공간 제한 등 예외 시 메모리 상태는 유지
		}
		return sanitized;
	}

	markEntered() {
		const state = this.load();
		if (!state.hasEntered) {
			state.hasEntered = true;
			state.firstEnteredAt = new Date().toISOString();
		}
		return this.save(state);
	}

	setClickProgress(date, count, activeUnboxingDate = date) {
		const state = this.load();
		state.clickProgress[date] = Math.max(0, Math.min(8, count));
		state.activeUnboxingDate = activeUnboxingDate;
		return this.save(state);
	}

	setActiveUnboxingDate(dateOrNull) {
		const state = this.load();
		state.activeUnboxingDate = dateOrNull;
		return this.save(state);
	}

	completeGiftOpen(date) {
		const state = this.load();
		state.clickProgress[date] = 8;
		state.activeUnboxingDate = null;
		if (!state.openedDates[date]) {
			state.openedDates[date] = {
				openedAt: new Date().toISOString(),
				giftId: date
			};
		}
		const boxSet = new Set(state.giftBox);
		boxSet.add(date);
		state.giftBox = Array.from(boxSet).sort();
		return this.save(state);
	}

	setCustomGiftData(date, payload) {
		const state = this.load();
		state.customGiftData[date] = payload;
		return this.save(state);
	}

	resetAdminTestData() {
		if (!this.isAdminMode) return this.load();
		const empty = createEmptyState();
		empty.hasEntered = true;
		try {
			window.localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(empty));
		} catch {
			// ignore
		}
		return empty;
	}

	resetSingleDateAdmin(date) {
		if (!this.isAdminMode) return this.load();
		const state = this.load();
		delete state.openedDates[date];
		delete state.clickProgress[date];
		delete state.customGiftData[date];
		state.giftBox = state.giftBox.filter((d) => d !== date);
		if (state.activeUnboxingDate === date) {
			state.activeUnboxingDate = null;
		}
		return this.save(state);
	}
}

export const storageService = new StorageService();
