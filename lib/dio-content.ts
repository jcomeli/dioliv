/** 메인 페이지(프리미엄 리뉴얼)에서 쓰는 문구·데이터 모음. 내용 수정은 이 파일에서 하면 됩니다. */

import { PRICE } from "@/lib/prices"

export const KAKAO_CHANNEL = "https://pf.kakao.com/_lfCjn/chat"
export const PHONE = "010-2643-1922"
export const NAVER_PLACE = "https://naver.me/xExIe66q"
export const NAVER_BLOG = "https://blog.naver.com/dioliv"
export const SMARTSTORE = "https://smartstore.naver.com/dioliv"
export const DAANGN =
  "https://www.daangn.com/kr/local-profile/dio%EB%A6%AC%EB%B9%99%EC%95%A4%EB%94%94%EC%9E%90%EC%9D%B8-w8feq9gkef3n/"

/** 작업 후기와 작업 기록에 남아 있는 단지만 적습니다 */
export const servedAreas = [
  { area: "동탄·화성", names: ["동탄역 롯데캐슬", "청계동 롯데캐슬 알바트로스", "동탄역 더힐", "동탄역 디에트르 퍼스티지", "동탄역 한화 꿈에그린 프레스티지", "동탄역 포레너스", "동탄역 시범더샵센트럴시티", "동탄 더샵센트럴시티 2차", "동탄역 시범대원칸타빌", "동탄 대원칸타빌포레지움", "동탄호수 아이파크", "동탄호수 하우스디더레이크", "동탄 경남아너스빌", "반도유보라 아이비파크", "행복마을 푸르지오", "영천동 상록리슈빌", "송동 LH26단지 레이크빌", "청계동 모아미래도", "남동탄 자이파밀리에", "힐스테이트 동탄포레", "장지동 호반6차", "예당마을 우미린 제일풍경채", "동탄 금강펜트리움 4차", "동탄 파라곤 2", "목동 르파비스", "동탄 신안인스빌 리베라", "산척동 중흥에스클래스", "서동탄자이", "서동탄역 더샵파크시티", "신동탄 SK뷰파크", "신동탄 롯데캐슬", "병점 신한에스빌", "안화동마을 5단지", "반정아이파크캐슬 4단지", "봉담 임광그대가"] },
  { area: "수원·오산", names: ["호매실 경남아너스빌", "호매실역 서희스타힐스", "수원역 센트럴아반시티", "수원 SK스카이뷰", "수원 한화포레나", "수원 두산위브하늘채", "모아미래도 센트럴타운", "매탄 레이크", "영통 삼성태영", "영통 SK뷰", "오산 원동 힐스테이트"] },
  { area: "용인·광교", names: ["기흥 현대모닝사이드", "기흥 푸르지오 포레피스", "기흥 코오롱 하늘채", "기흥 신창미션힐", "흥덕마을 호반베르디움", "구성자이 3차", "구성 데코빌리지", "동천센트럴자이", "성복역 현대홈타운", "죽전 더샵보정애비뉴", "역북동 서희스타힐스포레스트", "광교 중흥에스클래스", "광교 아이파크", "광교 더리브"] },
  { area: "평택·분당·광주", names: ["평택 센트럴자이", "평택 소사벌더샵", "분당 파크타운", "분당 SK뷰파크", "광주 헤라빌리지"] },
]
export const servedComplexes = servedAreas.flatMap((a) => a.names)

/** 전후 사진은 같은 자리에서 찍은 두 장을 겹쳐 같은 크기로 잘라 낸 것입니다. 유리에 비친 실내 빛은 전후 모두 보정해 덜어 냈습니다 */
export const cases = [
  { key: "albatross", name: "청계동 롯데캐슬 알바트로스", desc: "46평 · 빗물 얼룩 제거", before: "/images/cases/albatross-before.jpg", after: "/images/cases/albatross-after.jpg" },
]

export type WindowItem = { key: string; label: string; price: number; unit?: string; image?: string; max?: number }

export const windowItems: WindowItem[] = [
  { key: "living_sym", label: "거실창 기본 (대칭형)", price: PRICE.livingSym, image: "/images/windows/living-sym.png" },
  { key: "living_asym", label: "거실창 비대칭형", price: PRICE.livingAsym, image: "/images/windows/living-asym.png" },
  { key: "split", label: "입면분할창", price: PRICE.split, image: "/images/windows/split.png" },
  { key: "room", label: "방창", price: PRICE.room, unit: "개당", image: "/images/windows/room-1.png" },
  { key: "railing", label: "유리난간", price: PRICE.railing, unit: "개당" },
  { key: "screen", label: "방충망·창틀 (집 전체)", price: PRICE.screenFrame, unit: "옵션", max: 1 },
]

export const plans = [
  { k: "거실 메인창 (비대칭형)", name: "Basic", price: PRICE.livingAsym.toLocaleString("ko-KR"), time: "약 60분", items: ["창문로봇 + 수작업 마감", "실내창·외부창 기본 포함", "친환경 세정제 사용"] },
  { k: "대칭형 거실창 1 + 방창 2", name: "Standard", price: PRICE.standardSet.toLocaleString("ko-KR"), time: "약 90분 · 추천", items: ["Basic 전체 포함", "방창 2개 실내외 청소", "모서리·가장자리 수작업 마감"], highlight: true },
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
