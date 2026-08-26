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

const GEMINI_MODEL = 'gemini-3.7-flash';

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

	const apiKey = context.env.GEMINI_API_KEY;
	if (!apiKey) return json(fallbackQuestions(risk));

	try {
		const prompt = `학교의 학생과 선생님을 위한 Risk 관리 도우미입니다. 사용자가 입력한 Risk에 맞는 한국어 질문을 정확히 2개 생성하세요. importance에는 피해나 영향의 중요도 질문 1개, likelihood에는 실제 발생 가능성 질문 1개를 넣으세요. 반드시 JSON만 반환하고 형식은 {"importance":"질문","likelihood":"질문"}입니다. Risk: ${risk}`;
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), 15000);
		let response;
		try {
			response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					contents: [{ parts: [{ text: prompt }] }],
					generationConfig: { responseMimeType: 'application/json' }
				}),
				signal: controller.signal
			});
		} finally {
			clearTimeout(timeout);
		}
		if (!response.ok) throw new Error(`Gemini request failed: ${response.status}`);
		const result = await response.json();
		const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
		const questions = JSON.parse(text || '{}');
		if (typeof questions.importance !== 'string' || typeof questions.likelihood !== 'string') throw new Error('Invalid question response');
		return json({ importance: questions.importance.trim(), likelihood: questions.likelihood.trim() });
	} catch (error) {
		return json(fallbackQuestions(risk));
	}
}

export function onRequest(context) {
	if (context.request.method !== 'POST') return json({ error: 'POST 요청만 허용됩니다.' }, 405);
	return onRequestPost(context);
}
