import type { Metadata } from "next"
import { AreaLanding } from "@/components/area-landing"
import { SITE_NAME } from "@/lib/site-config"

const FAQS = [
  {
    "q": "평택 어느 지역까지 작업하나요?",
    "a": "평택 인근 아파트 작업 사례가 여러 건 있습니다. 위치와 일정에 따라 가능 여부가 달라질 수 있어 아파트명과 사진을 보내주시면 먼저 확인해 안내해 드립니다."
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
    "a": "평형과 오염도에 따라 다르지만 보통 한 집 2~3시간이면 끝납니다."
  },
  {
    "q": "견적은 어떻게 받나요?",
    "a": "카카오톡 채널로 아파트명, 평형, 창문 전체 사진을 보내주시면 작업 범위와 예상 금액을 안내해 드립니다."
  }
]

export const metadata: Metadata = {
  title: "평택 창문청소·유리창청소·외창청소 | 아파트 현장 후기",
  description: "평택 소사벌·센트럴자이 등 평택 아파트 창문청소, 유리창청소, 외창청소 작업 후기. 단지명, 작업 범위와 전후 사진을 확인하고 카톡으로 사진견적을 받아보세요.",
  alternates: { canonical: "/pyeongtaek" },
  openGraph: { title: `평택 창문청소 | ${SITE_NAME}`, url: "/pyeongtaek" },
}

export default function Page() {
  return (
    <AreaLanding
      path="/pyeongtaek"
      city="평택"
      eyebrow="Pyeongtaek Window Cleaning"
      h1Top="평택 아파트"
      h1Em="창문청소·유리창청소"
      lead="평택 아파트 현장에서 작업한 기록을 단지명, 작업 범위와 전후 사진으로 그대로 남깁니다. 위치와 일정에 따라 가능 여부가 달라 사진견적으로 먼저 안내해 드립니다."
      places={["소사벌","센트럴자이"]}
      match={/평택/}
      faqs={FAQS}
    />
  )
}
