import Image from "next/image"
import "../dio.css"
import { DioNav } from "@/components/dio-nav"
import { DioReveal } from "@/components/dio-reveal"
import { DioFooter } from "@/components/dio-footer"
import { KAKAO_CHANNEL, PHONE } from "@/lib/dio-content"
import { partnerApartments } from "@/lib/partner-apartments"

const benefits = [
  { value: "10세대부터", title: "참여 세대별 할인", text: "참여가 늘수록 세대별 비용을 낮춰 공동구매 혜택이 분명해집니다." },
  { value: "한 번에", title: "공지와 일정 운영", text: "신청 안내부터 세대별 방문 일정까지 단지 상황에 맞춰 정리합니다." },
  { value: "안전하게", title: "전문 작업자 진행", text: "산업안전기사·산업위생관리기사 자격 보유 작업자가 현장 기준과 작업 품질을 관리합니다." },
]
const steps = [
  { t: "단지 정보 전달", d: "단지명, 예상 참여 세대, 희망 시기를 알려주세요." },
  { t: "맞춤 제안서 제공", d: "창 구조와 세대 수를 확인해 단가와 입주민 안내 자료를 드립니다." },
  { t: "신청·일정 확정", d: "참여 세대를 취합하고 동별·라인별 작업 일정을 정리합니다." },
  { t: "방문 작업·검수", d: "세대별 작업 전후를 확인하고 현장을 깔끔하게 마무리합니다." },
]
const prices = [
  ["거실창 대칭형", "10만원", "9만원", "8.5만원"],
  ["거실창 비대칭형", "8만원", "7.2만원", "6.8만원"],
  ["방창", "4만원", "3.6만원", "3.4만원"],
  ["유리난간·기타", "2만원", "1.8만원", "1.7만원"],
]
const faqs = [
  ["누가 신청할 수 있나요?", "입주민대표회의, 관리사무소, 공동구매 담당자 또는 입주민 누구나 제휴를 제안할 수 있습니다."],
  ["최소 참여 세대가 있나요?", "개별 진행도 가능하며, 10세대 이상부터 공동구매 할인 단가가 적용됩니다."],
  ["공지 자료도 만들어 주나요?", "네. 단지 게시판과 입주민 커뮤니티에 바로 사용할 수 있는 안내 문구와 신청 방법을 제공합니다."],
  ["작업 범위는 어디까지인가요?", "기본은 유리면 중심이며 창틀·방충망 청소는 별도 옵션입니다. 구조상 작업이 어려운 구간은 견적 전에 안내합니다."],
]

export default function ComplexPage() {
  return (
    <main className="dio">
      <DioReveal />
      <DioNav />

      <section className="d-hero d-hero-sub">
        <Image className="d-hero-img" src="/images/cases/seodongtan-after.jpeg" alt="서동탄 아파트 창문 청소 후 선명해진 전망" fill priority sizes="100vw" />
        <div className="d-hero-shade" />
        <div className="d-hero-c">
          <div className="d-wrap">
            <span className="d-tag"><i />Apartment Partnership · 단지 공동구매</span>
            <h1>아파트 창문청소,<br /><em>단지 전체가 더 합리적으로.</em></h1>
            <p className="d-sub">관리사무소·입주민대표·공동구매 담당자를 위한 단지 제휴입니다. 참여 세대 할인부터 공지 자료와 일정 운영까지 함께 준비합니다.</p>
            <div className="d-ctas">
              <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">카톡으로 단지 제휴 상담 <span className="d-arr">→</span></a>
              <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">{PHONE}</a>
            </div>
            <div className="d-hero-meta">
              <div><b>10세대부터</b><span>참여 세대 할인</span></div>
              <div><b>공지 자료</b><span>입주민 안내문 제공</span></div>
              <div><b>국가기술자격 2종</b><span>산업안전기사 · 산업위생관리기사</span></div>
            </div>
          </div>
        </div>
      </section>

      <div className="d-marq" aria-label="제휴 진행 단지">
        <div className="d-marq-track">
          {[...partnerApartments, ...partnerApartments].map((n, i) => <span key={`${n}-${i}`}>{n}</span>)}
        </div>
      </div>

      <section className="d-pad">
        <div className="d-wrap">
          <div className="d-rv">
            <div className="d-eyebrow">Partnership Benefits</div>
            <h2 className="d-h2">단체 진행의 번거로움은 줄이고,<br />입주민 혜택은 분명하게</h2>
          </div>
          <div className="d-benefits">
            {benefits.map((b, i) => (
              <article key={b.title} className="d-benefit d-rv">
                <div className="d-benefit-top"><span className="d-n-sm">0{i + 1}</span><span className="d-benefit-v">{b.value}</span></div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="d-pad d-dark">
        <div className="d-wrap">
          <div className="d-rv">
            <div className="d-eyebrow">Simple Process</div>
            <h2 className="d-h2">문의 한 번이면,<br />운영까지 이어집니다</h2>
            <p className="d-lead">단지마다 다른 동 수, 창 구조, 공지 방식에 맞춰 실행 가능한 일정으로 제안합니다.</p>
          </div>
          <div className="d-proc">
            {steps.map((s, i) => (
              <div key={s.t} className="d-rv"><span className="d-n">0{i + 1}</span><h4>{s.t}</h4><p>{s.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="d-pad" id="pricing">
        <div className="d-wrap">
          <div className="d-rv">
            <div className="d-eyebrow">Group Pricing</div>
            <h2 className="d-h2">참여할수록 낮아지는,<br />세대별 가격</h2>
            <p className="d-lead">창 구조와 오염도에 따라 최종 견적이 달라질 수 있습니다.</p>
          </div>
          <div className="d-table d-rv" role="table" aria-label="공동구매 세대별 가격">
            <div className="d-tr d-th" role="row">
              <span role="columnheader">창 유형</span><span role="columnheader">개별</span><span role="columnheader">10세대+</span><span role="columnheader" className="d-gold">30세대+</span>
            </div>
            {prices.map((r) => (
              <div key={r[0]} className="d-tr" role="row">
                <b role="cell">{r[0]}</b><span role="cell" className="d-muted">{r[1]}</span><span role="cell">{r[2]}</span><b role="cell" className="d-best">{r[3]}</b>
              </div>
            ))}
          </div>
          <p className="d-note d-rv">방충망·창틀청소 옵션은 집 전체 10만원부터 별도 견적합니다.</p>
        </div>
      </section>

      <section className="d-pad d-pt0">
        <div className="d-wrap d-faq">
          <div className="d-rv">
            <div className="d-eyebrow">FAQ</div>
            <h2 className="d-h2">제휴 전에<br />많이 묻는 질문</h2>
            <p className="d-lead">단지명과 예상 참여 세대만 알려주셔도 상담을 시작할 수 있습니다.</p>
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

      <section className="d-pad d-dark d-final">
        <div className="d-wrap d-rv">
          <div className="d-eyebrow d-center">Start a Partnership</div>
          <h2 className="d-h2">우리 단지 창문청소,<br />쉽게 시작해 보세요</h2>
          <p className="d-lead">견적서와 입주민 공지 자료까지 준비해 드립니다.</p>
          <div className="d-ctas">
            <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">카톡으로 단지 제휴 상담 <span className="d-arr">→</span></a>
            <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">전화 상담</a>
          </div>
        </div>
      </section>

      <DioFooter />

      <div className="d-mcta">
        <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">전화</a>
        <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">제휴 문의</a>
      </div>
    </main>
  )
}
