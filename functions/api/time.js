function getKstParts(nowMs) {
	const formatter = new Intl.DateTimeFormat('en-CA', {
		timeZone: 'Asia/Seoul',
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
		second: '2-digit',
		hour12: false
	});

	const parts = Object.create(null);
	for (const part of formatter.formatToParts(new Date(nowMs))) {
		if (part.type !== 'literal') {
			parts[part.type] = part.value;
		}
	}

	const hour = parts.hour === '24' ? '00' : parts.hour;
	const kstDate = `${parts.year}-${parts.month}-${parts.day}`;

	return {
		nowMs,
		kstDate,
		year: Number(parts.year),
		month: Number(parts.month),
		day: Number(parts.day),
		kstTimeString: `${kstDate} ${hour}:${parts.minute}:${parts.second} KST`
	};
}

export function onRequestGet() {
	const payload = getKstParts(Date.now());
	return new Response(JSON.stringify(payload), {
		status: 200,
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0'
		}
	});
}
