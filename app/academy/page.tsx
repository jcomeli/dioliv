import type { Metadata } from "next"
import Image from "next/image"
import "../dio.css"
import { DioNav } from "@/components/dio-nav"
import { DioReveal } from "@/components/dio-reveal"
import { DioFooter } from "@/components/dio-footer"
import { DioAcademyForm } from "@/components/dio-academy-form"
import { PHONE } from "@/lib/dio-content"
import { SITE_NAME } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "유리창청소 창업교육 | 아파트 창문청소 실무 교육",
  description: "동탄에서 아파트 창문청소를 직접 운영하는 DIO의 유리창청소 창업교육. 창 구조별 작업법, 창문로봇 활용, 안전 기준, 사진견적과 고객 응대까지 현장 실무 중심으로 배웁니다.",
  alternates: { canonical: "/academy" },
  openGraph: { title: `유리창청소 창업교육 | ${SITE_NAME}`, url: "/academy", images: ["/images/cases/jungheung-after.jpg"] },
}

const who = [
  { t: "유리창청소로 창업하고 싶은 분", d: "적은 장비로 시작할 수 있는 아파트 창문청소를 처음부터 체계적으로 배우고 싶은 분." },
  { t: "청소업에 유리창을 더하고 싶은 분", d: "입주청소·거주청소를 하면서 외창과 유리까지 직접 맡아 작업 범위를 넓히고 싶은 분." },
  { t: "직장과 병행하려는 분", d: "주말이나 공휴일을 활용해 투잡으로 시작해 보고 싶은 분." },
]
const curriculum = [
  { t: "장비와 세정제", d: "스퀴지·패드·스크래퍼 등 기본 장비와 유리 전용 세정제를 고르고 쓰는 법." },
  { t: "창 구조별 작업 순서", d: "대칭형·비대칭형 거실창, 입면분할창, 방창 등 아파트 창 구조에 맞는 작업 방법." },
  { t: "창문로봇 활용", d: "고층 외창에서 창문로봇을 쓰는 법과 수작업으로 마감하는 요령." },
  { t: "안전 기준", d: "작업 전 확인할 것, 작업을 멈춰야 하는 날씨와 창 구조 등 현장 안전 수칙." },
  { t: "물때·오염 판단", d: "제거되는 오염과 청소로 해결되지 않는 손상을 구분하고 고객에게 미리 안내하는 법." },
  { t: "사진견적과 고객 응대", d: "창문 사진으로 견적을 내는 기준, 예약과 일정 관리, 후기를 관리하는 방법." },
]
const steps = [
  { t: "상담 신청", d: "희망 지역과 형태, 경험을 남겨 주시면 연락드립니다." },
  { t: "맞춤 일정 안내", d: "목표와 경험에 맞춰 교육 내용과 일정, 비용을 안내합니다." },
  { t: "이론 · 현장 실습", d: "기본기를 익힌 뒤 실제 창 구조에서 직접 작업해 봅니다." },
  { t: "창업 준비", d: "장비 구성, 견적 기준, 온라인 홍보 채널 준비를 함께 점검합니다." },
]
const faqs = [
  ["청소 경험이 전혀 없어도 되나요?", "네. 장비 잡는 법부터 시작합니다. 경험에 따라 교육 내용과 실습 비중을 조정합니다."],
  ["교육 기간과 비용은 어떻게 되나요?", "희망 형태와 경험에 따라 달라 상담 후 안내해 드립니다."],
  ["장비는 따로 준비해야 하나요?", "교육 중에는 필요한 장비를 사용할 수 있으며, 창업 시 필요한 장비 구성도 함께 안내합니다."],
  ["고층 외창 작업도 배우나요?", "창문로봇과 안전 기준을 함께 다룹니다. 외부 로프 작업 등 별도 자격이 필요한 작업은 범위에서 제외합니다."],
]

export default function AcademyPage() {
  return (
    <main className="dio">
      <DioReveal />
      <DioNav />

      <section className="d-hero d-hero-sub">
        <Image className="d-hero-img" src="/images/cases/jungheung-after.jpg" alt="창문청소 후 맑아진 아파트 거실창" fill priority sizes="100vw" />
        <div className="d-hero-shade" />
        <div className="d-hero-c">
          <div className="d-wrap">
            <span className="d-tag"><i />Window Cleaning Academy · 유리창청소 창업교육</span>
            <h1>현장에서 쓰는 기술 그대로,<br /><em>유리창청소 창업교육.</em></h1>
            <p className="d-sub">동탄에서 아파트 창문청소를 직접 운영하는 DIO가 창 구조별 작업법부터 안전, 견적과 고객 응대까지 실무 중심으로 알려드립니다.</p>
            <div className="d-ctas">
              <a href="#apply" className="d-btn d-btn-gold">교육 상담 신청 <span className="d-arr">→</span></a>
              <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">전화 문의</a>
            </div>
            <div className="d-hero-meta">
              <div><b>실무 중심</b><span>이론 + 현장 실습</span></div>
              <div><b>국가기술자격 2종</b><span>산업안전기사 · 산업위생관리기사</span></div>
              <div><b>맞춤 상담</b><span>경험·목표별 일정 안내</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="d-pad">
        <div className="d-wrap">
          <div className="d-rv">
            <div className="d-eyebrow">Who It&apos;s For</div>
            <h2 className="d-h2">이런 분께<br />추천합니다</h2>
          </div>
          <div className="d-benefits">
            {who.map((w, i) => (
              <article key={w.t} className="d-benefit d-rv">
                <div className="d-benefit-top"><span className="d-n-sm">0{i + 1}</span></div>
                <h3>{w.t}</h3>
                <p>{w.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="d-pad d-pt0">
        <div className="d-wrap">
          <div className="d-rv">
            <div className="d-eyebrow">Curriculum</div>
            <h2 className="d-h2">무엇을<br />배우나요</h2>
            <p className="d-lead">실제 현장에서 매일 쓰는 내용만 담았습니다. 경험에 따라 비중을 조정합니다.</p>
          </div>
          <div className="d-trust d-trust-3 d-rv">
            {curriculum.map((c, i) => (
              <div key={c.t}><span className="d-ic">0{i + 1}</span><h4>{c.t}</h4><p>{c.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="d-pad d-dark">
        <div className="d-wrap">
          <div className="d-rv">
            <div className="d-eyebrow">Process</div>
            <h2 className="d-h2">상담부터 창업 준비까지,<br />네 단계로 진행합니다</h2>
          </div>
          <div className="d-proc">
            {steps.map((s, i) => (
              <div key={s.t} className="d-rv"><span className="d-n">0{i + 1}</span><h4>{s.t}</h4><p>{s.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="d-pad">
        <div className="d-wrap d-faq">
          <div className="d-rv">
            <div className="d-eyebrow">FAQ</div>
            <h2 className="d-h2">교육 전에<br />많이 묻는 질문</h2>
            <p className="d-lead">현장 작업 사례는 <a href="/reviews" className="d-ul">작업 후기</a>에서 확인할 수 있습니다.</p>
          </div>
          <div className="d-rv">
            {faqs.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}<i /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="d-pad d-dark" id="apply">
        <div className="d-wrap d-book">
          <div className="d-rv">
            <div className="d-eyebrow">Apply</div>
            <h2 className="d-h2">교육 상담,<br />부담 없이 시작하세요</h2>
            <p className="d-lead">희망 지역과 형태만 남겨 주시면 교육 내용과 일정, 비용을 안내해 드립니다.</p>
            <div className="d-contact">
              <a href={`tel:${PHONE}`}><b>{PHONE}</b><span>전화 상담 →</span></a>
            </div>
          </div>
          <DioAcademyForm />
        </div>
      </section>

      <DioFooter />
      <div className="d-mcta">
        <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">전화</a>
        <a href="#apply" className="d-btn d-btn-gold">교육 상담</a>
      </div>
    </main>
  )
}
