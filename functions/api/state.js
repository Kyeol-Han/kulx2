/**
 * Cloudflare Pages Function: /api/state
 * - Cloudflare Pages 대시보드에서 KV 네임스페이스(변수명: ADVENT_KV)가 바인딩되어 있으면
 *   초은이의 개봉 기록과 작성 내용(소원·편지·꽃다발)을 서버에 영구 저장합니다.
 * - 기존 기록이 비어있는 새 접속에 의해 덮어쓰이지 않도록 비파괴(non-destructive) 병합을 수행합니다.
 */

const KV_KEY = 'chos_advent_user_state_v1';

function json(data, status = 200) {
	return new Response(JSON.stringify(data), {
		status,
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0'
		}
	});
}

function emptyState() {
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
	const base = emptyState();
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

function mergeStates(existingRaw, incomingRaw) {
	const a = sanitizeState(existingRaw);
	const b = sanitizeState(incomingRaw);

	const merged = emptyState();
	merged.hasEntered = a.hasEntered || b.hasEntered;

	const firstCandidates = [a.firstEnteredAt, b.firstEnteredAt].filter(Boolean).sort();
	merged.firstEnteredAt = firstCandidates[0] || null;

	const lastCandidates = [a.lastActivityAt, b.lastActivityAt].filter(Boolean).sort();
	merged.lastActivityAt = lastCandidates[lastCandidates.length - 1] || new Date().toISOString();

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

	const allProgressDates = new Set([...Object.keys(a.clickProgress), ...Object.keys(b.clickProgress)]);
	for (const d of allProgressDates) {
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

export async function onRequestGet(context) {
	const kv = context.env?.ADVENT_KV;
	if (!kv) {
		return json({ ok: true, persisted: false, reason: 'KV_NOT_BOUND', state: null });
	}

	try {
		const stored = await kv.get(KV_KEY, 'json');
		return json({
			ok: true,
			persisted: true,
			state: stored ? sanitizeState(stored) : null
		});
	} catch (error) {
		return json({ ok: false, persisted: false, error: 'KV_READ_FAILED' }, 500);
	}
}

export async function onRequestPost(context) {
	const kv = context.env?.ADVENT_KV;
	let incoming;
	try {
		const body = await context.request.json();
		incoming = sanitizeState(body?.state);
	} catch {
		return json({ ok: false, error: 'INVALID_JSON' }, 400);
	}

	if (!kv) {
		return json({ ok: true, persisted: false, reason: 'KV_NOT_BOUND', state: incoming });
	}

	try {
		const existing = await kv.get(KV_KEY, 'json');
		const merged = existing ? mergeStates(existing, incoming) : incoming;
		await kv.put(KV_KEY, JSON.stringify(merged));
		return json({ ok: true, persisted: true, state: merged });
	} catch {
		return json({ ok: false, persisted: false, error: 'KV_WRITE_FAILED' }, 500);
	}
}
