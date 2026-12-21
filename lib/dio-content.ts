/** 메인 페이지(프리미엄 리뉴얼)에서 쓰는 문구·데이터 모음. 내용 수정은 이 파일에서 하면 됩니다. */

export const KAKAO_CHANNEL = "https://pf.kakao.com/_lfCjn/chat"
export const PHONE = "010-2643-1922"
export const NAVER_PLACE = "https://naver.me/xExIe66q"
export const NAVER_BLOG = "https://blog.naver.com/dioliv"
export const SMARTSTORE = "https://smartstore.naver.com/dioliv"
export const DAANGN =
  "https://www.daangn.com/kr/local-profile/dio%EB%A6%AC%EB%B9%99%EC%95%A4%EB%94%94%EC%9E%90%EC%9D%B8-w8feq9gkef3n/"

export const servedComplexes = [
  "동탄역 롯데캐슬",
  "동탄역 더힐",
  "중흥에스클래스",
  "SK스카이뷰",
  "서동탄자이",
  "반도유보라 아이비파크",
  "한화 꿈에그린 프레스티지",
  "경남아너스빌",
  "광교 중흥에스클래스",
  "기흥 현대모닝사이드",
  "평택 센트럴자이",
  "송동 LH26단지 레이크빌",
  "동탄역 포레너스",
  "상록리슈빌",
]

export const cases = [
  { key: "jungheung", name: "동탄 중흥에스클래스", desc: "거실 외창 · 물때 제거", before: "/images/cases/jungheung-before.jpg", after: "/images/cases/jungheung-after.jpg" },
  { key: "sk", name: "SK스카이뷰", desc: "거실 외창 · 실제 작업", before: "/images/cases/sk-before.jpg", after: "/images/cases/sk-after.jpg" },
  { key: "seodongtan", name: "서동탄자이", desc: "고층 거실창 · 실제 작업", before: "/images/cases/seodongtan-before.jpeg", after: "/images/cases/seodongtan-after.jpeg" },
]

export type WindowItem = { key: string; label: string; price: number; unit?: string; image?: string }

export const windowItems: WindowItem[] = [
  { key: "living_sym", label: "거실창 기본 (대칭형)", price: 100000, image: "/images/windows/living-sym.png" },
  { key: "living_asym", label: "거실창 비대칭형", price: 80000, image: "/images/windows/living-asym.png" },
  { key: "split", label: "입면분할창", price: 160000, image: "/images/windows/split.png" },
  { key: "room", label: "방창", price: 40000, unit: "개당", image: "/images/windows/room-1.png" },
  { key: "railing", label: "유리난간", price: 10000, unit: "개당" },
  { key: "screen", label: "방충망·창틀 (집 전체)", price: 100000, unit: "옵션" },
]

export const plans = [
  { k: "거실 메인창 (비대칭형)", name: "Basic", price: "80,000", time: "약 60분", items: ["창문로봇 + 수작업 마감", "실내창·외부창 기본 포함", "친환경 세정제 사용"] },
  { k: "대칭형 거실창 1 + 방창 2", name: "Standard", price: "180,000", time: "약 90분 · 추천", items: ["Basic 전체 포함", "방창 2개 실내외 청소", "모서리·가장자리 수작업 마감"], highlight: true },
  { k: "거실 1 + 방 n / 특수 구조", name: "Bespoke", price: null, time: "시간 협의", items: ["Standard 전체 포함", "방 추가·특수 구조 대응", "유리난간·창틀·레일 청소 가능", "층수 제한 없음"] },
]

export const steps = [
  { t: "사진 보내기", d: "아파트명, 평형, 창문 전체 사진을 카톡으로 보내 주세요." },
  { t: "견적·일정 확정", d: "사진을 확인하고 방문 전에 최종 금액과 시간을 안내드립니다." },
  { t: "방문 작업", d: "창문로봇과 수작업으로 한 집 2~3시간 작업합니다." },
  { t: "함께 확인", d: "고객님과 결과를 같이 확인한 뒤 마무리합니다." },
]

export const trust = [
  { t: "산업안전기사·산업위생관리기사", d: "산업안전기사와 산업위생관리기사 자격을 보유한 작업자가 현장 안전과 위생 기준을 확인하며 작업합니다." },
  { t: "배상책임보험 가입", d: "작업 중 생길 수 있는 사고에 대비해 배상책임보험에 가입했습니다." },
  { t: "친환경 세정제 + 검증 장비", d: "유리 전용 세정제와 Unger, 유리제로 등 전문 장비를 사용합니다." },
  { t: "영하 0도 이하 작업 불가", d: "물이 얼 수 있는 날씨나 기상이 좋지 않은 날에는 일정을 다시 잡습니다." },
]

export const reviews = [
  { who: "오산 센트럴 푸르지오 고객", text: "7년 된 아파트이고 고층인데 앞이 뿌옇게 보여서 신경 쓰였는데, 청소하고 나니 뷰가 훨씬 잘 보이고 예뻐졌어요. 로봇 두 대가 왔다 갔다 하면서 닦아주고, 못 닿는 부분은 사람이 꼼꼼하게 마무리까지 다 해주셨어요." },
  { who: "동탄역 한화 꿈에그린 고객", text: "인테리어 끝내고 유리창 청소했습니다. 돈 쓰면서 가장 잘했다는 생각이 들 만큼 만족했습니다. 사장님 정말 친절하시고 꼼꼼하게 잘 해주십니다." },
  { who: "동탄 이지더원 고객", text: "저렴한 가격에 엄청 깨끗하게 청소해주셨어요. 얼룩이랑 물때가 깨끗하게 지워져서 창문이 아주 선명하네요. 다음에 또 이용하고 싶어요." },
  { who: "동탄 상록리슈빌 고객", text: "새로운 장소로 온 기분이에요. 집안이 환해졌어요. 시야가 확 트인 느낌! 젊은 사장님이 엄청 꼼꼼하고 깔끔하시고 친절하세요." },
  { who: "동탄 목동 힐스테이트 고객", text: "로봇 청소라고 해서 얼마나 깨끗하겠어 했는데, 완전 대만족입니다! 가격 대비 최고네요." },
  { who: "동탄 파라곤2 고객", text: "창문 청소 하나로 집안 분위기가 바뀌네요. 너무 상쾌합니다! 다음에 또 예약할게요." },
]

export const areas = [
  { n: "동탄", d: "1·2신도시 전 지역", main: true },
  { n: "화성", d: "아파트 외창·유리창", href: "/hwaseong" },
  { n: "수원", d: "아파트 외창·유리창", href: "/suwon" },
  { n: "용인", d: "아파트 외창·유리창", href: "/yongin" },
  { n: "오산", d: "아파트 외창·유리창", href: "/osan" },
  { n: "평택", d: "아파트 외창·유리창", href: "/pyeongtaek" },
]

export const faqs = [
  { q: "기본 가격에 무엇이 포함되나요?", a: "선택한 창의 실내창과 외부창 청소, 로봇 작업과 작업자의 수작업 마감이 포함됩니다. 방충망과 창틀은 집 전체 10만원부터 추가할 수 있습니다." },
  { q: "표시된 가격과 최종 견적이 달라질 수 있나요?", a: "표시 금액은 일반적인 창 구조의 시작 가격입니다. 창 크기와 개수, 개폐 구조, 오염도에 따라 달라질 수 있으며 방문 전에 사진을 확인하고 최종 금액을 안내합니다." },
  { q: "비가 오거나 날씨가 추워도 작업하나요?", a: "안전과 작업 품질에 영향을 주는 강풍·폭우에는 일정을 조정할 수 있습니다. 결빙 위험이 있는 영하 기온에서는 작업하지 않습니다." },
  { q: "어떤 사진을 보내야 견적을 받을 수 있나요?", a: "아파트명과 평형, 청소할 창문 전체가 보이는 사진, 창문이 열리는 구조가 보이는 사진을 카톡으로 보내주시면 됩니다." },
  { q: "동탄 외 지역도 창문청소가 가능한가요?", a: "동탄을 중심으로 화성, 수원, 오산, 용인, 평택 등 이동 시간 약 1시간 안팎의 경기남부 지역을 방문합니다. 주소를 보내주시면 가능 여부를 안내합니다." },
  { q: "상가나 매장 유리도 가능한가요?", a: "네, 아파트 외 상가·매장 쇼윈도 유리도 작업합니다. 상가는 현장 조건이 달라 카톡으로 별도 문의해 주세요." },
]
