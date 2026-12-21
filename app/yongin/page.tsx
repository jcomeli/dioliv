import type { Metadata } from "next"
import { AreaLanding } from "@/components/area-landing"
import { SITE_NAME } from "@/lib/site-config"

const FAQS = [
  {
    "q": "용인 어느 지역까지 작업하나요?",
    "a": "용인 인근 아파트 작업 사례가 여러 건 있습니다. 위치와 일정에 따라 가능 여부가 달라질 수 있어 아파트명과 사진을 보내주시면 먼저 확인해 안내해 드립니다."
  },
  {
    "q": "외창도 청소할 수 있나요?",
    "a": "베란다·창 구조와 안전 조건을 사진으로 먼저 확인한 뒤 작업합니다. 접근이 어렵거나 안전 확보가 어려운 창은 작업 전에 미리 말씀드립니다."
  },
  {
    "q": "오래된 물때도 모두 지워지나요?",
    "a": "표면 오염과 일반적인 물때는 대부분 제거됩니다. 다만 유리 필름, 석회·유막이 오래 굳은 경우, 이중창 내부 습기처럼 완전 제거가 어려운 경우가 있어 작업 전에 사진으로 상태를 보고 안내해 드립니다."
  },
  {
    "q": "작업 시간은 얼마나 걸리나요?",
    "a": "평형과 오염도에 따라 다릅니다. 최근 사례 기준으로 집 전체 유리·창틀·방충망 작업은 약 4시간 안팎이 걸렸습니다."
  },
  {
    "q": "견적은 어떻게 받나요?",
    "a": "카카오톡 채널로 아파트명, 평형, 창문 전체 사진을 보내주시면 작업 범위와 예상 금액을 안내해 드립니다."
  }
]

export const metadata: Metadata = {
  title: "용인 창문청소·유리창청소·외창청소 | 기흥·수지 아파트 후기",
  description: "용인 기흥·수지·구성·역북 아파트 창문청소, 유리창청소, 외창청소 작업 후기. 단지명, 작업 범위, 소요 시간과 전후 사진을 확인하고 카톡으로 사진견적을 받아보세요.",
  alternates: { canonical: "/yongin" },
  openGraph: { title: `용인 창문청소 | ${SITE_NAME}`, url: "/yongin" },
}

export default function Page() {
  return (
    <AreaLanding
      path="/yongin"
      city="용인"
      eyebrow="Yongin Window Cleaning"
      h1Top="용인 아파트"
      h1Em="창문청소·외창청소"
      lead="기흥·수지·구성·역북 등 용인 아파트 현장에서 작업한 기록을 단지명, 작업 범위, 소요 시간과 전후 사진으로 그대로 남깁니다."
      places={["기흥","구성","수지·성복","역북"]}
      match={/용인|기흥|수지|구성|성복|역북/}
      faqs={FAQS}
    />
  )
}
