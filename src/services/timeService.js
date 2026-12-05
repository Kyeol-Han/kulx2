/**
 * KST (Asia/Seoul, UTC+9) 기준 서버 시간 동기화 및 날짜 상태 판별 서비스
 * - Cloudflare Pages Function(/api/time)에서 서버 기준 시각을 가져온 뒤
 *   monotonic clock(performance.now)으로 경과 시간을 계산해 로컬 시스템 시계 조작을 방지합니다.
 */

const KST_FORMATTER = new Intl.DateTimeFormat('en-CA', {
	timeZone: 'Asia/Seoul',
	year: 'numeric',
	month: '2-digit',
	day: '2-digit',
	hour: '2-digit',
	minute: '2-digit',
	second: '2-digit',
	hour12: false
});

function formatMsToKst(ms) {
	const parts = Object.create(null);
	for (const part of KST_FORMATTER.formatToParts(new Date(ms))) {
		if (part.type !== 'literal') {
			parts[part.type] = part.value;
		}
	}
	const hour = parts.hour === '24' ? '00' : parts.hour;
	const kstDate = `${parts.year}-${parts.month}-${parts.day}`;
	return {
		kstDate,
		year: Number(parts.year),
		month: Number(parts.month),
		day: Number(parts.day),
		timeString: `${hour}:${parts.minute}:${parts.second}`,
		fullLabel: `${parts.year}년 ${Number(parts.month)}월 ${Number(parts.day)}일 ${hour}:${parts.minute} KST`
	};
}

class TimeService {
	constructor() {
		this.serverAnchorMs = null;
		this.perfAnchorMs = 0;
		this.source = 'local-fallback';
		this.adminOverrideDate = null;
	}

	async syncWithServer() {
		try {
			const reqStart = performance.now();
			const res = await fetch('/api/time', { cache: 'no-store' });
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			const data = await res.json();
			const reqEnd = performance.now();
			if (typeof data.nowMs === 'number' && Number.isFinite(data.nowMs)) {
				const latencyHalf = (reqEnd - reqStart) / 2;
				this.serverAnchorMs = data.nowMs + latencyHalf;
				this.perfAnchorMs = reqEnd;
				this.source = 'server';
				return true;
			}
		} catch {
			// 로컬 미리보기 또는 오프라인 환경에서는 KST 타임존 포맷으로 폴백
			if (this.serverAnchorMs === null) {
				this.serverAnchorMs = Date.now();
				this.perfAnchorMs = performance.now();
				this.source = 'local-fallback';
			}
		}
		return false;
	}

	getAuthoritativeNowMs() {
		if (this.serverAnchorMs === null) {
			this.serverAnchorMs = Date.now();
			this.perfAnchorMs = performance.now();
		}
		const elapsed = Math.max(0, performance.now() - this.perfAnchorMs);
		return this.serverAnchorMs + elapsed;
	}

	getRealKstSnapshot() {
		const info = formatMsToKst(this.getAuthoritativeNowMs());
		return {
			...info,
			source: this.source,
			isOverridden: false
		};
	}

	setAdminOverrideDate(dateStrOrNull) {
		if (!dateStrOrNull || !/^\d{4}-\d{2}-\d{2}$/.test(dateStrOrNull)) {
			this.adminOverrideDate = null;
			return;
		}
		this.adminOverrideDate = dateStrOrNull;
	}

	getEffectiveKstSnapshot(isAdminMode) {
		const real = this.getRealKstSnapshot();
		if (isAdminMode && this.adminOverrideDate) {
			const [y, m, d] = this.adminOverrideDate.split('-').map(Number);
			return {
				kstDate: this.adminOverrideDate,
				year: y,
				month: m,
				day: d,
				timeString: real.timeString,
				fullLabel: `${y}년 ${m}월 ${d}일 (테스트 날짜) KST`,
				source: 'admin-override',
				isOverridden: true
			};
		}
		return real;
	}
}

export const timeService = new TimeService();

/**
 * 날짜별 상태 판별:
 * - EXPIRED: 기준 날짜(todayKst)보다 이전 날짜 (트리에선 새 크리스마스 오너먼트로 변신)
 * - OPENED: 오늘 날짜이며 이미 개봉 완료됨
 * - AVAILABLE: 오늘 날짜이며 아직 개봉하지 않음
 * - LOCKED: 미래 날짜 (또는 아직 열 수 없음)
 */
export function resolveGiftStatus(giftDate, todayKst, openedDatesMap) {
	const isOpened = Boolean(openedDatesMap && openedDatesMap[giftDate]);
	if (giftDate < todayKst) {
		return 'EXPIRED';
	}
	if (giftDate === todayKst) {
		return isOpened ? 'OPENED' : 'AVAILABLE';
	}
	return 'LOCKED';
}
