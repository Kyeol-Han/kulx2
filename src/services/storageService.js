/**
 * 데이터 저장 및 복원 서비스
 * - 일반 사용자 데이터(USER_STORAGE_KEY)와 관리자 테스트 데이터(ADMIN_STORAGE_KEY)를 완전히 분리합니다.
 * - 서버 영구 저장(/api/state -> Cloudflare KV)이 연결되어 있으면 로컬과 비파괴 병합(merge)하여
 *   날짜가 지나거나 다른 기기/브라우저에서 접속해도 기록이 초기화되지 않고 유지됩니다.
 */

const USER_STORAGE_KEY = 'chos_advent_calendar_user_v1';
const ADMIN_STORAGE_KEY = 'chos_advent_calendar_admin_v1';

export const ORNAMENT_STYLES = ['red', 'gold', 'green', 'bell', 'candy', 'wreath', 'snowflake'];

function pickRandomOrnamentStyle() {
	const idx = Math.floor(Math.random() * ORNAMENT_STYLES.length);
	return ORNAMENT_STYLES[idx];
}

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
					giftId: typeof meta.giftId === 'string' ? meta.giftId : date,
					...(typeof meta.ornamentStyle === 'string' ? { ornamentStyle: meta.ornamentStyle } : {})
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

	const validDates = new Set(Object.keys(base.openedDates));
	if (Array.isArray(raw.giftBox)) {
		for (const d of raw.giftBox) {
			if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)) {
				validDates.add(d);
			}
		}
	}
	base.giftBox = Array.from(validDates).sort();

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

function mergeStates(aRaw, bRaw) {
	const a = sanitizeState(aRaw);
	const b = sanitizeState(bRaw);
	const merged = createEmptyState();

	merged.hasEntered = a.hasEntered || b.hasEntered;
	const firsts = [a.firstEnteredAt, b.firstEnteredAt].filter(Boolean).sort();
	merged.firstEnteredAt = firsts[0] || null;
	const lasts = [a.lastActivityAt, b.lastActivityAt].filter(Boolean).sort();
	merged.lastActivityAt = lasts[lasts.length - 1] || new Date().toISOString();

	merged.openedDates = { ...a.openedDates };
	for (const [date, meta] of Object.entries(b.openedDates)) {
		if (!merged.openedDates[date]) {
			merged.openedDates[date] = meta;
		} else {
			merged.openedDates[date] = {
				...merged.openedDates[date],
				...meta,
				ornamentStyle: merged.openedDates[date].ornamentStyle || meta.ornamentStyle
			};
		}
	}

	const allProgress = new Set([...Object.keys(a.clickProgress), ...Object.keys(b.clickProgress)]);
	for (const d of allProgress) {
		merged.clickProgress[d] = Math.max(a.clickProgress[d] || 0, b.clickProgress[d] || 0);
	}

	const boxSet = new Set([...a.giftBox, ...b.giftBox, ...Object.keys(merged.openedDates)]);
	merged.giftBox = Array.from(boxSet).sort();

	merged.activeUnboxingDate = b.activeUnboxingDate || a.activeUnboxingDate || null;
	if (merged.activeUnboxingDate && merged.openedDates[merged.activeUnboxingDate]) {
		merged.activeUnboxingDate = null;
	}

	merged.customGiftData = { ...a.customGiftData };
	for (const [date, payload] of Object.entries(b.customGiftData)) {
		const prev = merged.customGiftData[date];
		if (!prev) {
			merged.customGiftData[date] = payload;
		} else {
			const prevTs = prev.savedAt || prev.createdAt || '';
			const nextTs = payload.savedAt || payload.createdAt || '';
			merged.customGiftData[date] = nextTs >= prevTs ? payload : prev;
		}
	}

	return merged;
}

class StorageService {
	constructor() {
		this.isAdminMode = false;
		this.serverPersisted = false;
		this.syncTimer = null;
	}

	setAdminMode(enabled) {
		this.isAdminMode = Boolean(enabled);
	}

	getActiveKey() {
		return this.isAdminMode ? ADMIN_STORAGE_KEY : USER_STORAGE_KEY;
	}

	loadByKey(key) {
		try {
			const rawText = window.localStorage.getItem(key);
			if (!rawText) return createEmptyState();
			return sanitizeState(JSON.parse(rawText));
		} catch {
			return createEmptyState();
		}
	}

	load() {
		return this.loadByKey(this.getActiveKey());
	}

	save(nextState, { syncServer = true } = {}) {
		const sanitized = sanitizeState({
			...nextState,
			lastActivityAt: new Date().toISOString()
		});
		try {
			window.localStorage.setItem(this.getActiveKey(), JSON.stringify(sanitized));
		} catch {
			// 저장 공간 제한 등 예외 시 메모리 상태는 유지
		}

		if (syncServer && !this.isAdminMode) {
			this.scheduleServerPush(sanitized);
		}
		return sanitized;
	}

	scheduleServerPush(stateSnapshot) {
		if (this.syncTimer) {
			window.clearTimeout(this.syncTimer);
		}
		this.syncTimer = window.setTimeout(() => {
			this.pushUserStateToServer(stateSnapshot);
		}, 250);
	}

	async pushUserStateToServer(stateSnapshot) {
		if (this.isAdminMode) return false;
		try {
			const res = await fetch('/api/state', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ state: stateSnapshot })
			});
			if (!res.ok) return false;
			const data = await res.json();
			this.serverPersisted = Boolean(data.persisted);
			if (data.persisted && data.state) {
				const merged = mergeStates(this.loadByKey(USER_STORAGE_KEY), data.state);
				window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(merged));
			}
			return this.serverPersisted;
		} catch {
			return false;
		}
	}

	async syncUserFromServer() {
		const localUser = this.loadByKey(USER_STORAGE_KEY);
		try {
			const res = await fetch('/api/state', { cache: 'no-store' });
			if (!res.ok) return { persisted: false, state: localUser };
			const data = await res.json();
			this.serverPersisted = Boolean(data.persisted);

			if (!data.persisted) {
				return { persisted: false, state: localUser };
			}

			const merged = data.state ? mergeStates(localUser, data.state) : localUser;
			try {
				window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(merged));
			} catch {
				// ignore
			}

			// 로컬에만 있던 기록이 있으면 서버에도 올려 동기화
			const hasLocalContent =
				merged.hasEntered ||
				Object.keys(merged.openedDates).length > 0 ||
				Object.keys(merged.customGiftData).length > 0;
			if (hasLocalContent) {
				await this.pushUserStateToServer(merged);
			}
			return { persisted: true, state: merged };
		} catch {
			return { persisted: false, state: localUser };
		}
	}

	/**
	 * 관리자 모드에서 초은(실제 사용자)의 기록과 작성 내용을 읽기 전용으로 조회
	 */
	async fetchUserSubmissionsForAdmin() {
		const localUser = this.loadByKey(USER_STORAGE_KEY);
		try {
			const res = await fetch('/api/state', { cache: 'no-store' });
			if (!res.ok) return { persisted: false, state: localUser };
			const data = await res.json();
			this.serverPersisted = Boolean(data.persisted);
			const combined = data.state ? mergeStates(localUser, data.state) : localUser;
			return { persisted: this.serverPersisted, state: combined };
		} catch {
			return { persisted: false, state: localUser };
		}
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
		const existingMeta = state.openedDates[date];
		state.openedDates[date] = {
			openedAt: existingMeta?.openedAt || new Date().toISOString(),
			giftId: date,
			ornamentStyle: existingMeta?.ornamentStyle || pickRandomOrnamentStyle()
		};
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
