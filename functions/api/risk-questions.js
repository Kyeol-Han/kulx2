function json(data, status = 200) {
	return new Response(JSON.stringify(data), {
		status,
		headers: { 'Content-Type': 'application/json; charset=utf-8' }
	});
}

function fallbackQuestions(risk) {
	return {
		importance: `${risk}이(가) 발생했을 때 나와 학교생활에 미칠 영향은 어느 정도인가요?`,
		likelihood: `현재 학교생활에서 ${risk}이(가) 발생할 가능성은 어느 정도인가요?`
	};
}

export async function onRequestPost(context) {
	let risk;
	try {
		const body = await context.request.json();
		risk = typeof body.risk === 'string' ? body.risk.trim() : '';
	} catch (error) {
		return json({ error: 'JSON 요청 본문이 필요합니다.' }, 400);
	}

	if (!risk || risk.length > 80) {
		return json({ error: 'Risk는 1자 이상 80자 이하로 입력해 주세요.' }, 400);
	}

	return json(fallbackQuestions(risk));
}

export function onRequest(context) {
	if (context.request.method !== 'POST') return json({ error: 'POST 요청만 허용됩니다.' }, 405);
	return onRequestPost(context);
}
