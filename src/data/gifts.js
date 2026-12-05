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
			message: '내 사심 약간 넣었어 ㅎㅎ',
			buttonText: 'Listen to Christmas Carol',
			youtubeUrl: 'https://www.youtube.com/watch?v=5ZB9JLfIw_Q&list=RD5ZB9JLfIw_Q&start_radio=1',
			signature: 'Merry December'
		}
	},
	{
		id: '2026-12-11',
		date: '2026-12-11',
		day: 11,
		dateLabel: '12월 11일',
		title: '크리스마스 스크래치 복권',
		type: 'scratch',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '🎟️',
		summary: '직접 긁어서 확인하는 초은이만의 행운 복권',
		content: {
			ticketLabel: 'LUCKY WINTER LOTTERY · NO. 1211',
			instruction: '아래 금박을 마우스나 손가락으로 긁어보세요!',
			revealText: '행복 당첨!',
			subText: '올겨울 초은이에게 반짝이는 행복이 가득 찾아올 거예요 ✨'
		}
	},
	{
		id: '2026-12-12',
		date: '2026-12-12',
		day: 12,
		dateLabel: '12월 12일',
		title: '초은 탐구 퀴즈',
		type: 'quiz',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '💡',
		summary: '초은이의 매력을 맞혀보는 크리스마스 퀴즈',
		content: {
			question: '초은이의 장점은 무엇일까요?',
			options: [
				{ id: 1, label: '잘 웃어서 주변을 행복하게 해준다!' },
				{ id: 2, label: '일을 멋있게 한다!' },
				{ id: 3, label: '잘 먹는다!' }
			],
			feedback: {
				empty: '보기를 원하는 만큼 선택해 보세요! (여러 개 선택 가능)',
				one: '하나 더 있는 거 같은데..',
				two: '하나 더!',
				all: '정답!'
			},
			celebrationSub: '세 가지 전부 초은이의 사랑스러운 장점이니까요 ✨'
		}
	},
	{
		id: '2026-12-13',
		date: '2026-12-13',
		day: 13,
		dateLabel: '12월 13일',
		title: '행운의 캡슐 뽑기',
		type: 'gacha',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '💊',
		summary: '레버를 내려 열어보는 초은이 맞춤 캡슐 머신',
		content: {
			initialQuestion: '초은이의 단점은 무엇일까요?',
			capsuleMessage: '단점? 그게 뭐죠?',
			revealedTitle: '초은 이즈 완벽'
		}
	},
	{
		id: '2026-12-14',
		date: '2026-12-14',
		day: 14,
		dateLabel: '12월 14일',
		title: '나만의 꽃다발 선물',
		type: 'bouquet',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '💐',
		summary: '꽃밭에서 직접 고른 꽃으로 만드는 크리스마스 꽃다발',
		content: {
			headline: '초은이만을 위한 겨울 꽃밭',
			instruction: '마음에 드는 꽃을 원하는 만큼 골라 꽃다발을 만들어 보세요!',
			buttonText: '꽃다발 만들기',
			flowers: [
				{ id: 'red-rose', name: '레드 로즈', petal: '#B82025', petalLight: '#e64d52', center: '#f3dc9b' },
				{ id: 'snow-lily', name: '스노우 데이지', petal: '#FFFDF7', petalLight: '#f3efe2', center: '#e5b343' },
				{ id: 'gold-mimosa', name: '골드 해바라기', petal: '#D6AD55', petalLight: '#f7df94', center: '#6b3e14' },
				{ id: 'pink-tulip', name: '로맨틱 핑크', petal: '#eb7b99', petalLight: '#ffc6d5', center: '#fff4c2' },
				{ id: 'lavender', name: '라벤더 블룸', petal: '#9373cc', petalLight: '#ccb9f0', center: '#fff0ad' },
				{ id: 'sky-forget', name: '스카이 물망초', petal: '#5e9fd6', petalLight: '#b3daf7', center: '#f7dc79' },
				{ id: 'peach-peony', name: '피치 작약', petal: '#ef8f6a', petalLight: '#ffcbb5', center: '#ffe999' },
				{ id: 'poinsettia', name: '포인세티아', petal: '#c92329', petalLight: '#ef5b60', center: '#f3dc9b' }
			]
		}
	},
	{
		id: '2026-12-15',
		date: '2026-12-15',
		day: 15,
		dateLabel: '12월 15일',
		title: '초은 이행시',
		type: 'acrostic',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '✍️',
		summary: '초은 두 글자에 담은 따뜻한 이행시',
		content: {
			stampText: 'DEC 15\nPOEM',
			lines: [
				{ syllable: '초', text: '초은의 꽃말이 뭔지 아니?' },
				{ syllable: '은', text: '은근한 행복' }
			],
			signature: '오늘도 은근한 행복 가득하길 ✨'
		}
	},
	{
		id: '2026-12-16',
		date: '2026-12-16',
		day: 16,
		dateLabel: '12월 16일',
		title: '크리스마스 캐롤',
		type: 'carol',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '🎵',
		summary: '겨울 감성을 채워주는 크리스마스 캐롤 선물',
		content: {
			stampText: 'DEC 16\nCAROL',
			message: '포근한 캐롤 들으면서 행복한 하루 보내!',
			buttonText: 'Listen to Christmas Carol',
			youtubeUrl: 'https://www.youtube.com/watch?v=6VMvQS77QoU&list=RD6VMvQS77QoU&start_radio=1',
			signature: 'Merry December'
		}
	},
	{
		id: '2026-12-17',
		date: '2026-12-17',
		day: 17,
		dateLabel: '12월 17일',
		title: '식사 초대권',
		type: 'ticket',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '🎫',
		summary: "결's하우스 점심식사 황금 초대 티켓",
		content: {
			badge: 'GOLDEN INVITATION · NO. 1217',
			headline: "결's하우스 점심식사에 초대합니다!",
			howToUseLabel: '사용방법',
			howToUse: '입장시 초인종 누르고 카메라에 보여주기',
			guest: 'VIP GUEST · 초은'
		}
	},
	{
		id: '2026-12-18',
		date: '2026-12-18',
		day: 18,
		dateLabel: '12월 18일',
		title: '산타의 착한 아이 심사',
		type: 'santa',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '🎅',
		summary: '산타 손바닥 위에 손을 올려두고 소원을 비는 특별 심사',
		content: {
			holdPrompt: '산타의 손바닥 위에 손가락(마우스)을 3초간 올려주세요',
			evaluatingText: '허허허 초은이는...',
			passedText: '착한 아이구나!',
			wishPlaceholder: '산타에게 빌고 싶은 소원을 적어보세요 ✨',
			submitLabel: '입력 완료',
			finalMessage: '좋은 일이 있기를!'
		}
	},
	{
		id: '2026-12-19',
		date: '2026-12-19',
		day: 19,
		dateLabel: '12월 19일',
		title: '핫초코 교환권',
		type: 'hotchoco',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '☕',
		summary: '달콤하고 따뜻한 크리스마스 핫초코 교환 티켓',
		content: {
			badge: 'CHRISTMAS HOT COCOA TICKET · NO. 1219',
			ticketTitle: '핫초코 교환권',
			howToUseLabel: '사용방법',
			howToUse: '디엠으로 보내서 사용가능, 수령까지 최대 3일',
			footer: 'FOR 초은 · WARM WINTER TREAT'
		}
	},
	{
		id: '2026-12-20',
		date: '2026-12-20',
		day: 20,
		dateLabel: '12월 20일',
		title: '크리스마스 캐롤',
		type: 'carol',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '🎵',
		summary: '이제 진짜 이 노래를 들을 때! 크리스마스 캐롤 선물',
		content: {
			stampText: 'DEC 20\nCAROL',
			message: '이제 이 노래 들을 때야!',
			buttonText: 'Listen to Christmas Carol',
			youtubeUrl: 'https://www.youtube.com/watch?v=3mQ8zjP84W0&list=RD3mQ8zjP84W0&start_radio=1',
			signature: 'Merry December'
		}
	},
	{
		id: '2026-12-21',
		date: '2026-12-21',
		day: 21,
		dateLabel: '12월 21일',
		title: '연말결산 초은이의 영수증',
		type: 'receipt',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '🧾',
		summary: '2026년 초은이의 소중한 순간들을 정산한 연말 영수증',
		content: {
			storeName: "CHO'S YEAR-END SETTLEMENT",
			receiptNo: 'NO. 2026-1221 · CUSTOMER: 초은',
			items: [
				{ name: '행복', qty: '999개', price: '측정불가', refunded: false },
				{ name: '속상함', qty: '17개', price: '전부 환불처리', refunded: true },
				{ name: '감사함', qty: '365개', price: '측정불가', refunded: false },
				{ name: '배고픔', qty: '무한', price: '측정불가', refunded: false },
				{ name: '겨울의 낭만', qty: '180개', price: '1억', refunded: false },
				{ name: '한결', qty: '1개', price: '측정불가', refunded: false }
			],
			totalLabel: 'TOTAL',
			totalValue: '측정불가 (속상함 전액 환불 완료)',
			footerNote: 'THANK YOU FOR BEING WITH US IN 2026 🎄'
		}
	},
	{
		id: '2026-12-22',
		date: '2026-12-22',
		day: 22,
		dateLabel: '12월 22일',
		title: '크리스마스 캐롤',
		type: 'carol',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '🎵',
		summary: '크리스마스가 코앞으로 다가온 22일의 캐롤 선물',
		content: {
			stampText: 'DEC 22\nCAROL',
			message: '아이디어 고갈난거 아님! ㅎㅎ',
			buttonText: 'Listen to Christmas Carol',
			youtubeUrl: 'https://www.youtube.com/watch?v=odkJwr5ld7w&list=RDodkJwr5ld7w&start_radio=1',
			signature: 'Merry December'
		}
	},
	{
		id: '2026-12-23',
		date: '2026-12-23',
		day: 23,
		dateLabel: '12월 23일',
		title: '마법 지팡이',
		type: 'wand',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '🪄',
		summary: '평생 변하지 않는 마법을 걸 수 있는 신비한 지팡이',
		content: {
			badge: 'MYSTIC WINTER WAND · NO. 1223',
			magicDesc: '이 지팡이로는 ‘평생 변하지 않는 마법’을 사용할 수 있어요.',
			howToUseLabel: '사용방법',
			howToUse: '변하지 않길 바라는 것을 생각하고 지팡이 클릭하기',
			castMessage: '✨ 평생 변하지 않는 마법이 빛을 발하며 이루어졌어요 ✨'
		}
	},
	{
		id: '2026-12-24',
		date: '2026-12-24',
		day: 24,
		dateLabel: '12월 24일',
		title: '산타에게 보내는 편지',
		type: 'replyLetter',
		isStarFinale: false,
		isImplemented: true,
		previewIcon: '💌',
		summary: '크리스마스 이브, 산타에게 전하는 초은이의 편지',
		content: {
			stampText: 'DEC 24\nTO SANTA',
			prompt: '열심히 준비한 산타에게 하고 싶은 말',
			placeholder: '산타에게 전하고 싶은 마음을 자유롭게 적어보세요 🎄',
			submitLabel: '편지 저장하기'
		}
	},
	{
		id: '2026-12-25',
		date: '2026-12-25',
		day: 25,
		dateLabel: '12월 25일',
		title: '선물 교환권',
		type: 'finale',
		isStarFinale: true,
		isImplemented: true,
		previewIcon: '⭐',
		summary: '20일간의 여정을 완성하는 화려한 크리스마스 선물 교환권',
		content: {
			badge: 'GRAND FINALE · ROYAL CHRISTMAS TICKET',
			ticketTitle: '선물 교환권',
			headline: 'Merry Christmas, 초은!',
			howToUseLabel: '사용방법',
			howToUse: '산타에게 전달해주세요',
			footer: 'DEC 25 · SPECIAL EDITION FOR 초은'
		}
	}
];

export const GIFT_BY_DATE = Object.fromEntries(GIFTS.map((gift) => [gift.date, gift]));
