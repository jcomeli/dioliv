import Image from "next/image"
import "./dio.css"
import { DioNav } from "@/components/dio-nav"
import { DioHeroFog } from "@/components/dio-hero-fog"
import { DioBeforeAfter } from "@/components/dio-before-after"
import { DioEstimate } from "@/components/dio-estimate"
import { DioBooking } from "@/components/dio-booking"
import { DioReveal } from "@/components/dio-reveal"
import {
  KAKAO_CHANNEL, PHONE, NAVER_PLACE, NAVER_BLOG, SMARTSTORE, DAANGN,
  servedComplexes, plans, steps, trust, reviews, areas, faqs,
} from "@/lib/dio-content"
import { SITE_URL } from "@/lib/site-config"

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

export default function Home() {
  return (
    <main className="dio">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <DioReveal />
      <DioNav />

      {/* HERO */}
      <section className="d-hero" id="top">
        <Image className="d-hero-img" src="/images/cases/sk-after.jpg" alt="창문청소 후 선명해진 아파트 거실 전망" fill priority sizes="100vw" />
        <DioHeroFog src="/images/cases/sk-after.jpg" />
        <div className="d-hero-shade" />
        <div className="d-hero-c">
          <div className="d-wrap">
            <span className="d-tag"><i />동탄 아파트 창문·외창·유리 전문청소</span>
            <h1>창 너머의 풍경을,<br /><em>처음처럼 선명하게.</em></h1>
            <p className="d-sub">창문로봇의 정밀함과 전문가의 수작업 마감. 층수 제한 없이, 한 집 2~3시간이면 끝납니다.</p>
            <div className="d-ctas">
              <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">카톡으로 사진견적 받기 <span className="d-arr">→</span></a>
              <a href="#estimate" className="d-btn d-btn-ghost">예상 금액 계산하기</a>
            </div>
            <div className="d-hero-meta">
              <div><b>8만원~</b><span>거실창 시작 가격</span></div>
              <div><b>2~3시간</b><span>한 집 작업 시간</span></div>
              <div><b>국가기술자격 2종</b><span>산업안전기사 · 산업위생관리기사</span></div>
              <div><b>배상책임보험</b><span>가입 완료</span></div>
            </div>
          </div>
        </div>
        <div className="d-hint" aria-hidden="true">Scroll</div>
      </section>

      <div className="d-marq" aria-hidden="true">
        <div className="d-marq-track">
          {[...servedComplexes, ...servedComplexes].map((n, i) => <span key={i}>{n}</span>)}
        </div>
      </div>

      {/* BEFORE / AFTER */}
      <section className="d-pad" id="work">
        <div className="d-wrap">
          <div className="d-ba-head">
            <div className="d-rv">
              <div className="d-eyebrow">Before &amp; After</div>
              <h2 className="d-h2">말보다 선명한<br />실제 고객님 댁 사진</h2>
            </div>
          </div>
          <DioBeforeAfter />
        </div>
      </section>

      {/* SERVICES */}
      <section className="d-pad d-pt0" id="service">
        <div className="d-wrap">
          <div className="d-rv">
            <div className="d-eyebrow">Services</div>
            <h2 className="d-h2">집 한 채부터<br />단지 전체, 고층 외벽까지</h2>
          </div>
          <div className="d-svc">
            <a href="#estimate" className="d-card d-rv">
              <Image src="/images/cases/seodongtan-after.jpeg" alt="" fill sizes="(max-width: 640px) 100vw, 50vw" />
              <span className="d-no">01</span>
              <h3>아파트 창문·외창 청소</h3>
              <p>거실창·방창·주방창의 실내외 유리를 창문로봇과 수작업으로. 방충망·창틀은 옵션으로 함께.</p>
              <span className="d-more">예상 금액 보기 →</span>
            </a>
            <a href="/complex" className="d-card d-rv">
              <Image src="/images/cases/jungheung-after.jpg" alt="" fill sizes="(max-width: 640px) 100vw, 33vw" />
              <span className="d-no">02</span>
              <h3>단지 공동구매</h3>
              <p>10세대부터 참여 할인. 입주민 공지 자료와 세대별 일정까지 준비합니다.</p>
              <span className="d-more">단지 제휴 보기 →</span>
            </a>
            <a href="/drone" className="d-card d-rv">
              <Image src="/images/drone-hero.png" alt="" fill sizes="(max-width: 640px) 100vw, 33vw" />
              <span className="d-no">03</span>
              <h3>드론 외벽청소</h3>
              <p>주상복합·오피스 고층 외벽과 유리. 현장 진단 후 안전 계획이 갖춰진 구간만 진행합니다.</p>
              <span className="d-more">드론 청소 보기 →</span>
            </a>
          </div>
          <div className="d-rent d-rv">
            <div><h4>직접 닦고 싶다면, 창문로봇 대여</h4><p>전문가가 쓰는 창문로봇을 원하는 날짜에 빌려 쓰세요.</p></div>
            <a href={SMARTSTORE} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-ink">스마트스토어에서 예약 <span className="d-arr">→</span></a>
          </div>
        </div>
      </section>

      {/* ESTIMATE */}
      <section className="d-pad d-dark" id="estimate">
        <div className="d-wrap">
          <div className="d-rv">
            <div className="d-eyebrow">Instant Estimate</div>
            <h2 className="d-h2">창 개수만 고르면,<br />예상 금액이 바로 나옵니다</h2>
            <p className="d-lead">계산한 내용은 버튼 한 번으로 복사해 카톡으로 보낼 수 있습니다.</p>
          </div>
          <DioEstimate />
        </div>
      </section>

      {/* PRICING */}
      <section className="d-pad" id="pricing">
        <div className="d-wrap">
          <div className="d-rv">
            <div className="d-eyebrow">Pricing</div>
            <h2 className="d-h2">맡기기 전에 확인하는,<br />투명한 가격</h2>
          </div>
          <div className="d-price">
            {plans.map((p) => (
              <div key={p.name} className={`d-pc d-rv${p.highlight ? " hl" : ""}`}>
                <span className="d-k">{p.k}</span>
                <h3>{p.name}</h3>
                {p.price ? <div className="d-p">{p.price}<span>원~</span></div> : <div className="d-p d-p-sm">맞춤 견적</div>}
                <span className="d-t">{p.time}</span>
                <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
                <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn">카톡 견적 받기</a>
              </div>
            ))}
          </div>
          <div className="d-group d-rv">
            <div><h4>같은 단지 이웃과 함께 신청하세요</h4><p>참여 세대 수를 확인한 뒤 공동구매 가격을 안내드립니다.</p></div>
            <a href="/complex" className="d-btn d-btn-ink">단지 공동구매 안내 <span className="d-arr">→</span></a>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="d-pad d-dark">
        <div className="d-wrap">
          <div className="d-rv">
            <div className="d-eyebrow">Process</div>
            <h2 className="d-h2">예약부터 마무리까지,<br />네 단계면 충분합니다</h2>
          </div>
          <div className="d-proc">
            {steps.map((s, i) => (
              <div key={s.t} className="d-rv"><span className="d-n">0{i + 1}</span><h4>{s.t}</h4><p>{s.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="d-pad d-pb0">
        <div className="d-wrap">
          <div className="d-rv">
            <div className="d-eyebrow">Safety &amp; Quality</div>
            <h2 className="d-h2">안전을 먼저,<br />품질은 끝까지</h2>
          </div>
          <div className="d-trust d-rv">
            {trust.map((t, i) => (
              <div key={t.t}><span className="d-ic">0{i + 1}</span><h4>{t.t}</h4><p>{t.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="d-pad" id="reviews">
        <div className="d-wrap d-rv-wrap">
          <div className="d-rv d-sticky">
            <div className="d-eyebrow">Reviews</div>
            <h2 className="d-h2">다녀간 집에서<br />남겨 주신 말</h2>
            <p className="d-lead">모든 후기는 당근마켓과 네이버 플레이스에서 직접 확인하실 수 있습니다.</p>
            <div className="d-rv-src">
              <a className="d-chip" href={NAVER_PLACE} target="_blank" rel="noopener noreferrer">네이버 플레이스 ↗</a>
              <a className="d-chip" href={DAANGN} target="_blank" rel="noopener noreferrer">당근마켓 후기 ↗</a>
            </div>
          </div>
          <div className="d-rvs">
            {reviews.map((r) => (
              <figure key={r.who} className="d-q d-rv">
                <span className="d-stars" aria-label="별점 5점">★★★★★</span>
                <blockquote>“{r.text}”</blockquote>
                <figcaption><span>{r.who}</span><span>당근마켓</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* AREA */}
      <section className="d-pad d-dark">
        <div className="d-wrap d-area">
          <div className="d-rv">
            <div className="d-eyebrow">Service Area</div>
            <h2 className="d-h2">동탄에서 1시간,<br />경기남부 어디든</h2>
            <p className="d-lead">주소와 희망 날짜를 보내 주시면 방문 가능 여부를 바로 확인해 드립니다. 목록에 없는 지역도 문의해 주세요.</p>
          </div>
          <div className="d-cities d-rv">
            {areas.map((a) => (
              <a key={a.n} href="#book" className={a.main ? "main" : ""}>
                <b>{a.n} 창문청소</b><span>{a.d}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="d-pad" id="faq">
        <div className="d-wrap d-faq">
          <div className="d-rv">
            <div className="d-eyebrow">FAQ</div>
            <h2 className="d-h2">예약 전에<br />많이 묻는 질문</h2>
          </div>
          <div className="d-rv">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}<i /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* BOOK */}
      <section className="d-pad d-dark" id="book">
        <div className="d-wrap d-book">
          <div className="d-rv">
            <div className="d-eyebrow">Reservation</div>
            <h2 className="d-h2">원하시는 날짜,<br />미리 잡아 두세요</h2>
            <p className="d-lead">남겨 주신 내용으로 견적과 가능한 일정을 안내드립니다.</p>
            <div className="d-contact">
              <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer"><b>카카오톡 상담</b><span>사진 보내고 바로 견적 →</span></a>
              <a href={`tel:${PHONE}`}><b>{PHONE}</b><span>전화 상담 →</span></a>
            </div>
          </div>
          <DioBooking />
        </div>
      </section>

      <footer className="d-footer">
        <div className="d-wrap">
          <div className="d-ft">
            <a className="d-logo d-logo-chip" href="/" aria-label="DIO 리빙앤디자인 홈"><img className="d-logo-img" src="/images/logo-mark.png" alt="DIO 리빙앤디자인" width={274} height={174} /></a>
            <nav aria-label="외부 채널">
              <a href={NAVER_BLOG} target="_blank" rel="noopener noreferrer">네이버 블로그</a>
              <a href={NAVER_PLACE} target="_blank" rel="noopener noreferrer">네이버 플레이스</a>
              <a href={SMARTSTORE} target="_blank" rel="noopener noreferrer">스마트스토어</a>
              <a href={DAANGN} target="_blank" rel="noopener noreferrer">당근마켓</a>
            </nav>
          </div>
          <p className="d-legal">
            디아이오리빙앤디자인 (DIO Living &amp; Design) · 대표 전주형 · 사업자등록번호 787-19-02131<br />
            경기 화성시 동탄구 동탄대로6길 13 B102-2-03호 · {PHONE}<br />
            DIO Living &amp; Design은 에코백스 제조사·공식 판매사와 무관한 독립 서비스입니다. © 2026
          </p>
        </div>
      </footer>

      <div className="d-mcta">
        <a href="#estimate" className="d-btn d-btn-ghost">예상 금액</a>
        <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">카톡 사진견적</a>
      </div>
    </main>
  )
}
