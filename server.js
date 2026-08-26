const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;
const root = __dirname;

function send(response, status, body, type) {
	response.writeHead(status, { 'Content-Type': type });
	response.end(body);
}

function fallbackQuestions(risk) {
	return {
		importance: `${risk}이(가) 발생했을 때 나와 학교생활에 미칠 영향은 어느 정도인가요?`,
		likelihood: `현재 학교생활에서 ${risk}이(가) 발생할 가능성은 어느 정도인가요?`
	};
}

async function createQuestions(risk) {
	if (!process.env.OPENAI_API_KEY) return fallbackQuestions(risk);
	const response = await fetch('https://api.openai.com/v1/responses', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
		body: JSON.stringify({
			model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
			input: `Risk: ${risk}\n한국어로 해당 Risk에 맞는 질문을 정확히 2개만 JSON으로 만들어줘. importance는 피해나 영향의 중요도 질문, likelihood는 실제 발생 가능성 질문이어야 해. 형식: {"importance":"...","likelihood":"..."}`,
			text: { format: { type: 'json_object' } }
		})
	});
	if (!response.ok) throw new Error(`OpenAI returned ${response.status}`);
	const data = await response.json();
	const parsed = JSON.parse(data.output_text);
	if (!parsed.importance || !parsed.likelihood) throw new Error('Invalid OpenAI response');
	return parsed;
}

const server = http.createServer(async (request, response) => {
	if (request.method === 'POST' && request.url === '/api/risk-questions') {
		let body = '';
		request.on('data', chunk => { body += chunk; if (body.length > 5000) request.destroy(); });
		request.on('end', async () => {
			try {
				const risk = String(JSON.parse(body).risk || '').trim();
				if (!risk) return send(response, 400, JSON.stringify({ error: 'Risk is required' }), 'application/json');
				const questions = await createQuestions(risk);
				send(response, 200, JSON.stringify(questions), 'application/json');
			} catch (error) {
				send(response, 200, JSON.stringify(fallbackQuestions('이 Risk')), 'application/json');
			}
		});
		return;
	}

	const requestedPath = request.url === '/' ? '/index.html' : request.url;
	const filePath = path.resolve(root, `.${requestedPath}`);
	if (!filePath.startsWith(root)) return send(response, 403, 'Forbidden', 'text/plain');
	fs.readFile(filePath, (error, file) => {
		if (error) return send(response, 404, 'Not found', 'text/plain');
		const type = filePath.endsWith('.html') ? 'text/html; charset=utf-8' : 'text/plain; charset=utf-8';
		send(response, 200, file, type);
	});
});

server.listen(port, () => console.log(`PRM server running at http://localhost:${port}`));
