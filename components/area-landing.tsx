import Image from "next/image"
import "@/app/dio.css"
import { DioNav } from "@/components/dio-nav"
import { DioReveal } from "@/components/dio-reveal"
import { DioFooter } from "@/components/dio-footer"
import { KAKAO_CHANNEL, PHONE } from "@/lib/dio-content"
import { workLogs, workLogCover, workLogSummary } from "@/lib/work-logs"
import { SITE_URL, BUSINESS } from "@/lib/site-config"

export type AreaLandingProps = {
  path: string
  city: string
  eyebrow: string
  h1Top: string
  h1Em: string
  lead: string
  places: string[]
  match: RegExp
  faqs: { q: string; a: string }[]
}

const fmt = (d: string) => d.replaceAll("-", ".")

export function AreaLanding({ path, city, eyebrow, h1Top, h1Em, lead, places, match, faqs }: AreaLandingProps) {
  const logs = workLogs.filter((w) => w.kind === "review" && match.test(`${w.area} ${w.complex} ${w.title}`))
  const shown = logs.slice(0, 9)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `${city} 아파트 창문청소·외창청소·유리창청소`,
        serviceType: "창문청소",
        provider: { "@type": "LocalBusiness", name: BUSINESS.name, telephone: BUSINESS.phone, url: SITE_URL },
        areaServed: { "@type": "City", name: city },
        url: `${SITE_URL}${path}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  }

  return (
    <main className="dio">
      <DioReveal />
      <DioNav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="d-pad d-dark d-lite">
        <div className="d-wrap">
          <div className="d-eyebrow">{eyebrow}</div>
          <h1 className="d-h1">{h1Top}<br /><em>{h1Em}</em></h1>
          <p className="d-lead">{lead}</p>
          <div className="d-lite-meta"><b>{logs.length}</b><span>개의 {city} 인근 작업 기록</span></div>
          <div className="d-ctas">
            <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">카톡으로 사진견적 받기 <span className="d-arr">→</span></a>
            <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">전화 상담</a>
          </div>
        </div>
      </section>

      <section className="d-pad">
        <div className="d-wrap">
          <div className="d-eyebrow">Service</div>
          <h2 className="d-h2">{city}에서 이렇게 작업합니다</h2>
          <p className="d-lead">거실·방 유리와 외창, 창틀, 방충망까지 집 전체 또는 필요한 곳만 선택해 의뢰하실 수 있습니다. 로봇과 전문장비로 작업하고 마감은 수작업으로 확인합니다. 사례 기준 집 전체 작업은 평형과 오염도에 따라 다르지만 대략 4시간 안팎이 걸렸습니다.</p>
          <div className="d-cities d-rv">
            {places.map((p) => (
              <a key={p} href="#cases"><b>{p}</b><span>{city} 작업 사례 보기</span></a>
            ))}
          </div>
          <p className="d-note">외창은 베란다·창 구조와 안전 조건에 따라 작업 가능 여부가 달라질 수 있어, 사진으로 먼저 확인해 드립니다.</p>
        </div>
      </section>

      <section className="d-pad d-pt-sm" id="cases">
        <div className="d-wrap">
          <div className="d-eyebrow">Work Journal</div>
          <h2 className="d-h2">{city} 인근 최근 작업 후기</h2>
          <div className="d-logs">
            {shown.map((w) => (
              <a key={w.slug} href={`/reviews/${w.slug}`} className="d-log d-rv">
                <div className="d-log-img">
                  <Image src={workLogCover(w)} alt={`${w.title} 작업 전후`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                  <span className="d-log-kind">작업 후기</span>
                </div>
                <div className="d-log-body">
                  <div className="d-log-meta">{fmt(w.date)}{w.area ? ` · ${w.area}` : ""}</div>
                  <h3>{w.title}</h3>
                  <p>{workLogSummary(w)}</p>
                  <span className="d-more">자세히 보기 →</span>
                </div>
              </a>
            ))}
          </div>
          <p className="d-note"><a href="/reviews" className="d-ul">전체 작업 후기 보기</a></p>
        </div>
      </section>

      <section className="d-pad">
        <div className="d-wrap d-faq">
          <div className="d-rv">
            <div className="d-eyebrow">FAQ</div>
            <h2 className="d-h2">{city} 창문청소<br />자주 묻는 질문</h2>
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

      <section className="d-pad d-dark d-final">
        <div className="d-wrap d-rv">
          <div className="d-eyebrow d-center">Photo Estimate</div>
          <h2 className="d-h2">우리 집 창문도<br />사진 한 장으로 확인해 보세요</h2>
          <p className="d-lead">아파트명·평형·창문 사진을 보내주시면 작업 가능 여부와 예상 금액을 먼저 안내해 드립니다.</p>
          <div className="d-ctas">
            <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">카톡으로 사진견적 받기 <span className="d-arr">→</span></a>
            <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">전화 상담</a>
          </div>
        </div>
      </section>

      <DioFooter />
      <div className="d-mcta">
        <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">전화</a>
        <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">카톡 사진견적</a>
      </div>
    </main>
  )
}
