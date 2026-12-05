/**
 * 입장 페이지 및 영화적인 양문 오픈 + 빛의 섬광 + 줌인 전환 연출
 */

const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

export function setupEntrance({ hasEnteredBefore, onEnterComplete }) {
	const entranceStage = document.getElementById('entrance-stage');
	const entranceContent = document.getElementById('entrance-content');
	const enterBtn = document.getElementById('enter-calendar-btn');
	const noteEl = document.getElementById('entrance-note');
	const doorsOverlay = document.getElementById('doors-overlay');
	const treeStage = document.getElementById('tree-stage');

	if (hasEnteredBefore && noteEl) {
		noteEl.textContent = '다시 찾아왔구나, 초은 ✨ 문을 열고 오늘의 트리를 확인해 보세요';
	}

	let isAnimating = false;

	async function playDoorSequence() {
		if (isAnimating) return;
		isAnimating = true;
		enterBtn.disabled = true;

		// 1. 입장 문구 부드럽게 퇴장
		entranceContent.classList.add('is-leaving');

		// 2. 크리스마스 양문 오버레이 등장
		doorsOverlay.hidden = false;
		await new Promise((r) => window.requestAnimationFrame(r));
		doorsOverlay.classList.add('is-visible');
		await wait(340);

		// 3. 중앙에서 바깥쪽으로 문이 열리며 빛과 줌인 시작
		doorsOverlay.classList.add('is-opening');
		await wait(950);

		// 4. 문 틈에서 강렬한 빛의 섬광이 화면을 감쌈
		doorsOverlay.classList.add('is-flash');
		await wait(550);

		// 5. 트리 장면 미리 준비하고 밝은 빛이 서서히 걷히며 트리 공개
		entranceStage.hidden = true;
		document.body.classList.remove('state-entrance');
		document.body.classList.add('state-tree');

		treeStage.hidden = false;
		await new Promise((r) => window.requestAnimationFrame(r));
		treeStage.classList.add('is-revealed');

		doorsOverlay.classList.add('is-fading-out');

		await wait(850);
		doorsOverlay.hidden = true;
		doorsOverlay.classList.remove('is-visible', 'is-opening', 'is-flash', 'is-fading-out');

		onEnterComplete();
	}

	enterBtn.addEventListener('click', playDoorSequence);
}
