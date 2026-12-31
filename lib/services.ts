/**
 * 홈케어 서비스 상세페이지 데이터.
 * - published: 운영(Production)에 공개할지. false면 운영에서는 404, Preview/로컬에서만 "준비 중"으로 보입니다.
 * - 가격은 lib/prices.ts의 게시 중인 값만 씁니다. 확정 전 가격은 여기에도 적지 않습니다.
 * - 2026-12-29 대표 지시로 전체 공개·검색 노출. "판매 가능"이 아닌 서비스에는 가격·예약을 넣지 않습니다.
 */
import { windowItems, type WindowItem } from "@/lib/dio-content"

export type ServiceStatus = "판매 가능" | "준비 중" | "수요 조사" | "교육 필요" | "협력업체 필요" | "보류" | "견적 상담"

export type Service = {
  slug: string
  name: string
  status: ServiceStatus
  published: boolean
  lead: string
  /** 검색 결과와 화면 큰 제목. 지역명을 넣은 서비스만 지정합니다. */
  h1?: string
  /** 검색 결과용 제목·설명. 첫 화면과 지역 페이지의 검색어와 겹치지 않게 적습니다. */
  seoTitle: string
  seoDesc: string
  scope: string[]
  limits: string[]
  /** 견적에서 고를 수 있는 항목. price가 있으면 합산합니다. */
  options: (Omit<WindowItem, "price"> & { price?: number })[]
  photos: string[]
  /** 작업 후기 중 함께 보여줄 글 */
  logMatch?: RegExp
  /** 방문 지역 안내 문장. 없으면 아파트 문의 기본 문장을 씁니다. */
  areaNote?: string
  /** 자주 묻는 질문을 FAQPage 구조화 데이터로도 내보냅니다. */
  faqLd?: boolean
  /** 가격 안내 섹션 링크를 함께 보여줍니다. */
  priceLink?: boolean
}

export const REGIONS = ["동탄", "화성", "수원", "오산", "용인", "평택"]

const askPhotos = ["아파트명(또는 상호)과 평형·면적", "전체가 보이는 사진", "문제가 보이는 가까운 사진", "희망 날짜"]
const opts = (...labels: string[]) => labels.map((label, i) => ({ key: `o${i}`, label, max: 10 }))

export const services: Service[] = [
  {
    slug: "window-cleaning", name: "아파트 창문·외창 청소", status: "판매 가능", published: true,
    seoTitle: "아파트 창문·외창 청소 작업 범위·가격", seoDesc: "거실창·방창 안팎 유리청소의 작업 범위, 시작 가격, 진행 순서, 견적 비교 확인 항목을 안내합니다.",
    lead: "거실창·방창의 안팎 유리를 창문로봇과 수작업으로 청소합니다. 필요한 창만 골라 맡기셔도 됩니다.",
    scope: ["거실창·방창 실내외 유리", "유리난간(선택)", "방충망·창틀(집 전체 선택)"],
    limits: ["복층유리 내부 습기, 백화, 유리 손상은 청소로 없어지지 않습니다.", "창 구조와 안전 조건에 따라 작업할 수 없는 창은 먼저 말씀드립니다.", "영하의 결빙 위험, 강풍·폭우에는 일정을 조정합니다."],
    options: windowItems, photos: ["아파트명과 평형", "청소할 창 전체 사진", "창이 열리는 구조 사진", "희망 날짜"],
    logMatch: /외창|유리/,
  },
  {
    slug: "commercial-cleaning", name: "상가 유리청소", status: "판매 가능", published: true,
    seoTitle: "상가 유리청소·쇼윈도 청소 안내", seoDesc: "매장 전면 유리와 쇼윈도, 유리문 청소의 작업 범위와 견적 방법, 정기 관리 상담을 안내합니다.",
    lead: "매장 전면 유리와 쇼윈도를 청소합니다. 면적과 높이, 작업 시간대가 달라 사진을 보고 견적을 안내합니다.",
    scope: ["매장 전면 유리·쇼윈도", "유리문", "정기 관리 주기 상담"],
    limits: ["높은 곳은 현장 안전 조건에 따라 제한될 수 있습니다.", "유리 손상과 부식은 청소로 없어지지 않습니다."],
    options: opts("전면 유리(칸)", "유리문(짝)"), photos: ["상호와 위치(동 단위)", "매장 전면 전체 사진", "높이를 알 수 있는 사진", "원하는 작업 시간대와 주기"],
  },
  {
    slug: "screen-replacement", name: "방충망 수리·교체·설치", status: "견적 상담", published: true,
    h1: "동탄 방충망 수리·교체·설치", seoTitle: "동탄 방충망 수리·교체·설치 (화성·수원·오산)", seoDesc: "동탄·화성·수원·오산·용인·평택 아파트 방문, 방충망 수리, 교체, 설치를 사진 견적으로 상담합니다.",
    lead: "찢어지거나 처진 방충망의 수리·교체와 새 설치를 사진으로 확인한 뒤 견적을 안내합니다.", scope: ["방충망 수리", "방충망 교체·설치", "미세방충망·블랙스텐 망 상담", "방충망 부품"],
    limits: ["틀이 휘거나 깨진 경우는 망 교체만으로 해결되지 않습니다."], options: opts("소형 방충망", "대형 방충망"), photos: askPhotos,
  },
  {
    slug: "screen-door", name: "방충망 청소·교체 상담", status: "견적 상담", published: true,
    h1: "동탄 방충망 청소·교체 상담", seoTitle: "동탄 방충망 교체·청소 상담 (화성·수원)", seoDesc: "동탄 중심 화성·오산·수원·용인·평택 방충망 청소와 교체 상담. 사진을 보내 주시면 확인 후 안내합니다.",
    lead: "방충망 청소와 교체 상담을 접수하고 있습니다. 교체 일정은 사진 확인 후 안내합니다.", scope: ["방충망 청소", "방충망 교체 상담(상담 접수 중)"],
    limits: ["교체 일정과 가격은 사진 확인 후 안내합니다.", "영하 0도 이하, 결빙, 강풍, 폭우 때는 작업할 수 없습니다."],
    options: opts("방충망(짝)"), photos: ["방충망이 보이는 창 전체 사진", "찢어짐·먼지 등 문제 부분 가까운 사진", "틀과 롤러 부분 사진"],
    areaNote: "동탄을 중심으로 화성, 오산, 수원, 용인, 평택(이동 약 1시간) 문의를 받습니다. 일정과 거리에 따라 가능 여부를 먼저 안내합니다.",
    faqLd: true, priceLink: true,
  },
  {
    slug: "shop-glass", name: "상가·매장 유리청소", status: "견적 상담", published: true,
    h1: "동탄 상가·매장 유리청소", seoTitle: "동탄 상가·매장 유리청소 (화성·수원·오산)", seoDesc: "동탄 상가·매장 유리청소 상담. 화성·오산·수원·용인·평택, 매장 전면 사진을 보고 카톡으로 안내합니다.",
    lead: "매장 전면 유리와 출입문 청소를 상담합니다. 상가는 현장 조건이 달라 가격은 카톡 별도 문의입니다.", scope: ["매장 전면 유리", "출입문 유리"],
    limits: ["가격은 카톡 별도 문의입니다.", "영하 0도 이하, 결빙, 강풍, 폭우 때는 작업할 수 없습니다."],
    options: opts("전면 유리(칸)", "유리문(짝)"), photos: ["매장 전면 사진", "층수와 유리 면적", "희망 시간대"],
    areaNote: "동탄을 중심으로 화성, 오산, 수원, 용인, 평택(이동 약 1시간) 상가·매장 문의를 받습니다. 일정과 거리에 따라 가능 여부를 먼저 안내합니다.",
    faqLd: true, priceLink: true,
  },
  {
    slug: "sash-repair", name: "창문·샷시 수리", status: "견적 상담", published: true,
    h1: "동탄 창문·샷시 수리", seoTitle: "동탄 샷시 수리, 창문 롤러·손잡이 (화성·수원)", seoDesc: "동탄·화성·수원·오산·용인·평택 아파트 방문, 뻑뻑한 창, 롤러·손잡이·잠금장치 수리를 사진 견적으로 상담합니다.",
    lead: "뻑뻑한 창, 헐거운 손잡이와 잠금장치를 사진으로 확인한 뒤 수리 범위와 견적을 안내합니다.", scope: ["롤러", "레일", "자동손잡이", "크리센트"],
    limits: ["단종 부품과 유리 교체는 어려울 수 있습니다.", "큰 창은 직접 빼지 마세요."], options: opts("롤러(창 1짝)", "손잡이", "크리센트"), photos: askPhotos,
  },
  {
    slug: "draft-proofing", name: "외풍·먼지 차단(방풍시공)", status: "견적 상담", published: true,
    h1: "동탄 외풍·먼지 차단 방풍시공", seoTitle: "동탄 방풍시공, 창틀 외풍·먼지 차단 (화성·수원)", seoDesc: "동탄·화성·수원·오산·용인·평택 아파트 방문, 창틀 외풍과 먼지를 줄이는 방풍시공을 사진 견적으로 상담합니다.",
    lead: "창을 닫아도 들어오는 찬바람과 창틀 먼지를 사진으로 확인한 뒤 방풍시공 범위와 견적을 안내합니다.", scope: ["모헤어 상태 확인·교체", "틈 차단 자재 시공"],
    limits: ["여닫이·시스템창, 변형된 창틀은 적용이 어려울 수 있습니다.", "결로 해결을 보장하지 않습니다."], options: opts("점검할 창"), photos: askPhotos,
  },
  {
    slug: "mold-removal", name: "창틀·베란다 곰팡이 청소", status: "견적 상담", published: true,
    h1: "동탄 창틀·베란다 곰팡이 청소", seoTitle: "동탄 곰팡이 청소, 창틀·베란다 (화성·수원·오산)", seoDesc: "동탄·화성·수원·오산·용인·평택 아파트 방문, 창틀 실리콘과 베란다 표면 곰팡이 청소를 사진 견적으로 상담합니다.",
    lead: "창틀 실리콘과 베란다 표면의 곰팡이를 사진으로 확인한 뒤 청소 범위와 견적을 안내합니다.", scope: ["창틀·실리콘 표면", "베란다 벽면 표면"],
    limits: ["누수·단열 문제는 원인 점검이 먼저입니다.", "재발하지 않는다고 약속하지 않습니다."], options: opts("창틀 곰팡이(곳)", "베란다"), photos: askPhotos,
  },
  {
    slug: "glass-restoration", name: "유리 연마·복원", status: "보류", published: true,
    seoTitle: "유리 흠집·백화 연마 복원 안내", seoDesc: "유리 흠집·백화의 연마·복원은 검토 단계이며 현재 접수하지 않습니다.",
    lead: "흠집·백화 유리의 연마와 복원은 검토 단계입니다.", scope: ["검토 중"],
    limits: ["현재 접수하지 않습니다."], options: [], photos: askPhotos,
  },
  {
    slug: "mattress-cleaning", name: "매트리스 청소", status: "견적 상담", published: true,
    h1: "동탄 매트리스 청소", seoTitle: "동탄 매트리스 청소 (화성·수원·오산·용인)", seoDesc: "동탄·화성·수원·오산·용인·평택 아파트 방문, 매트리스 먼지와 얼룩 청소를 사진 견적으로 상담합니다.",
    lead: "매트리스의 먼지와 얼룩을 사진으로 확인한 뒤 청소 방법과 견적을 안내합니다.", scope: ["매트리스 먼지 청소", "얼룩·냄새 상태 확인 후 방법 상담"],
    limits: ["오래된 얼룩은 남을 수 있습니다."], options: opts("매트리스"), photos: askPhotos,
  },
  {
    slug: "sofa-cleaning", name: "패브릭 소파 청소", status: "견적 상담", published: true,
    h1: "동탄 패브릭 소파 청소", seoTitle: "동탄 소파 청소, 패브릭 소파 (화성·수원·오산)", seoDesc: "동탄·화성·수원·오산·용인·평택 아파트 방문, 패브릭 소파의 얼룩과 먼지 청소를 사진 견적으로 상담합니다.",
    lead: "패브릭 소파의 얼룩과 먼지를 사진으로 확인한 뒤 청소 방법과 견적을 안내합니다.", scope: ["패브릭 소파"],
    limits: ["소재와 얼룩 종류에 따라 남는 자국이 있을 수 있습니다."], options: opts("소파"), photos: askPhotos,
  },
]

export const isProduction = process.env.VERCEL_ENV === "production"
export const visibleServices = () => services.filter((s) => s.published || !isProduction)
export const getService = (slug: string) => visibleServices().find((s) => s.slug === slug)
