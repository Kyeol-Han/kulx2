/**
 * Cho's Advent Calendar — 20일간의 선물 데이터 (2026-12-06 ~ 2026-12-25)
 * 12월 10일 ~ 25일은 아래 배열의 해당 날짜 객체만 채우면 UI와 보관함에 자동 반영됩니다.
 */

export const CALENDAR_START = '2026-12-06';
export const CALENDAR_END = '2026-12-25';

/**
 * 트리 위의 20개 오너먼트 배치 좌표 (% 단위: left, top)
 * 12월 6일 ~ 24일(19개)은 날짜별 봉투(지나면 오너먼트로 변신),
 * 12월 25일은 트리 꼭대기의 별 오너먼트로 렌더링됩니다.
 */
export const TREE_POSITIONS = {
	6:  { x: 50, y: 20.5, ornamentStyle: 'red' },
	7:  { x: 39, y: 28,   ornamentStyle: 'gold' },
	8:  { x: 61, y: 29,   ornamentStyle: 'green' },
	9:  { x: 49, y: 35.5, ornamentStyle: 'bell' },
	10: { x: 31, y: 41.5, ornamentStyle: 'red' },
	11: { x: 69, y: 42.5, ornamentStyle: 'gold' },
	12: { x: 42, y: 47.5, ornamentStyle: 'green' },
	13: { x: 58, y: 48.5, ornamentStyle: 'red' },
	14: { x: 24, y: 54.5, ornamentStyle: 'bell' },
	15: { x: 75, y: 55.5, ornamentStyle: 'gold' },
	16: { x: 37, y: 59.5, ornamentStyle: 'red' },
	17: { x: 50, y: 61,   ornamentStyle: 'green' },
	18: { x: 63, y: 60.5, ornamentStyle: 'bell' },
	19: { x: 21, y: 68.5, ornamentStyle: 'gold' },
	20: { x: 79, y: 69,   ornamentStyle: 'red' },
	21: { x: 35, y: 72.5, ornamentStyle: 'green' },
	22: { x: 50, y: 74,   ornamentStyle: 'gold' },
	23: { x: 65, y: 73,   ornamentStyle: 'red' },
	24: { x: 50, y: 84,   ornamentStyle: 'bell' },
	25: { x: 50, y: 5.5,  ornamentStyle: 'star' }
};

export const GIFTS = [
	{
		id: '2026-12-06',
		date: '2026-12-06',
		day: 6,
		dateLabel: '12월 6일',
		title: '첫 번째 편지',
		type: 'letter',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '✉️',
		summary: '어드벤트 캘린더의 문을 여는 첫 번째 손편지',
		content: {
			stampText: 'DEC 06\nFOR CHO',
			message:
				'초은아 깜짝 놀랐지? 너가 어드벤트 캘린더 가지고 싶다고 해서 만들어봤어. 실물은 아니지만 열심히 만들었으니까 매일매일 기대해도 좋아ㅋ',
			signature: 'From. 너의 산타'
		}
	},
	{
		id: '2026-12-07',
		date: '2026-12-07',
		day: 7,
		dateLabel: '12월 7일',
		title: '크리스마스 캐롤',
		type: 'carol',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '🎵',
		summary: '월요일을 따뜻하게 밝혀주는 크리스마스 캐롤 플레이리스트',
		content: {
			stampText: 'DEC 07\nCAROL',
			message: '캐롤과 함께 월요일도 화이팅!',
			buttonText: 'Listen to Christmas Carol',
			youtubeUrl: 'https://www.youtube.com/watch?v=TNKETaLoUs8&list=RDTNKETaLoUs8&start_radio=1',
			signature: '오늘도 기분 좋은 하루 보내길'
		}
	},
	{
		id: '2026-12-08',
		date: '2026-12-08',
		day: 8,
		dateLabel: '12월 8일',
		title: '붕어빵 쿠폰',
		type: 'coupon',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '🥐',
		summary: '따끈한 슈크림이 듬뿍 담긴 특별 붕어빵 교환 쿠폰',
		content: {
			couponTitle: '붕어빵 쿠폰',
			notice: '안내사항: 화면을 캡쳐해서 사용 가능!',
			issuedTo: '초은 전용 · VALID IN WINTER 2026'
		}
	},
	{
		id: '2026-12-09',
		date: '2026-12-09',
		day: 9,
		dateLabel: '12월 9일',
		title: '특별한 영상',
		type: 'video',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '🎬',
		summary: '초은이를 위해 골라둔 특별한 영상 선물',
		content: {
			headline: '초은을 위한 특별한 영상 선물',
			description: '아래 버튼을 누르면 새 탭에서 영상 선물이 열립니다.',
			buttonText: 'Watch Your Gift',
			youtubeUrl: 'https://youtu.be/WOL7wky1BeQ?si=MD8A8pd2G_kk759p'
		}
	},
	{
		id: '2026-12-10',
		date: '2026-12-10',
		day: 10,
		dateLabel: '12월 10일',
		title: '크리스마스 캐롤',
		type: 'carol',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '🎵',
		summary: '하루를 포근하게 감싸주는 크리스마스 캐롤 선물',
		content: {
			stampText: 'DEC 10\nCAROL',
			message: '오늘도 따뜻한 캐롤과 함께 기분 좋은 하루 보내!',
			buttonText: 'Listen to Christmas Carol',
			youtubeUrl: 'https://www.youtube.com/watch?v=5ZB9JLfIw_Q&list=RD5ZB9JLfIw_Q&start_radio=1',
			signature: 'Merry December'
		}
	},
	...Array.from({ length: 14 }, (_, idx) => {
		const day = 11 + idx;
		const date = `2026-12-${String(day).padStart(2, '0')}`;
		return {
			id: date,
			date,
			day,
			dateLabel: `12월 ${day}일`,
			title: `${day}일의 선물`,
			type: 'placeholder',
			isStarFinale: false,
			isImplemented: false,
			previewIcon: '🎁',
			summary: `12월 ${day}일에 공개될 선물을 정성껏 준비하고 있어요.`,
			content: {
				stampText: `DEC ${day}\nSOON`,
				message: `12월 ${day}일의 선물은 곧 채워질 예정이에요!\n조금만 기다려줘 초은아 🎄`,
				signature: 'Coming Soon'
			}
		};
	}),
	{
		id: '2026-12-25',
		date: '2026-12-25',
		day: 25,
		dateLabel: '12월 25일',
		title: '크리스마스의 별',
		type: 'finale',
		isStarFinale: true,
		isImplemented: false,
		previewIcon: '⭐',
		summary: '20일간의 여정을 완성하는 12월 25일의 마지막 별 선물',
		content: {
			headline: 'Merry Christmas, 초은!',
			message:
				'20일 동안 매일 찾아와 줘서 고마워.\n12월 25일 마지막 별의 선물은 곧 가장 특별한 내용으로 채워질 예정이야! ✨',
			signature: 'Merry Christmas 2026'
		}
	}
];

export const GIFT_BY_DATE = Object.fromEntries(GIFTS.map((gift) => [gift.date, gift]));
