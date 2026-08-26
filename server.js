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

const server = http.createServer(async (request, response) => {
	if (request.method === 'POST' && request.url === '/api/risk-questions') {
		let body = '';
		request.on('data', chunk => { body += chunk; if (body.length > 5000) request.destroy(); });
		request.on('end', async () => {
			try {
				const risk = String(JSON.parse(body).risk || '').trim();
				if (!risk) return send(response, 400, JSON.stringify({ error: 'Risk is required' }), 'application/json');
				const questions = fallbackQuestions(risk);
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
