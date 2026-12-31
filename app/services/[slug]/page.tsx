import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import "../../dio.css"
import { DioNav } from "@/components/dio-nav"
import { DioFooter } from "@/components/dio-footer"
import { DioServiceQuote } from "@/components/dio-service-quote"
import { KAKAO_CHANNEL, PHONE, NAVER_PLACE } from "@/lib/dio-content"
import { getService, visibleServices, REGIONS } from "@/lib/services"
import { details } from "@/lib/service-details"
import { manwon } from "@/lib/prices"
import { ogBase, serviceJsonLd } from "@/lib/service-seo"
import { workLogs, workLogCover, workLogSummary } from "@/lib/work-logs"

export const dynamicParams = false
export const generateStaticParams = () => visibleServices().map((s) => ({ slug: s.slug }))

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug)
  if (!s) return {}
  const url = `/services/${s.slug}`
  return {
    title: s.seoTitle,
    description: s.seoDesc,
    alternates: { canonical: url },
    openGraph: { ...ogBase, url, title: s.seoTitle, description: s.seoDesc },
    twitter: { card: "summary_large_image", title: s.seoTitle, description: s.seoDesc },
  }
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug)
  if (!s) notFound()
  const ready = s.status === "판매 가능"
  const quote = s.status === "견적 상담"
  const d = details[s.slug]
  const picked = d.logSlugs ? d.logSlugs.map((slug) => workLogs.find((w) => w.slug === slug)).filter((w) => w !== undefined) : []
  const logs = picked.length ? picked : s.logMatch ? workLogs.filter((w) => w.kind === "review" && s.logMatch!.test(w.scope)).slice(0, 3) : []
  const prices = ready ? s.options.filter((o) => o.price !== undefined) : []
  const others = visibleServices().filter((o) => o.slug !== s.slug)

  return (
    <main className="dio">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(s, ready)) }} />
      <DioNav />

      <section className="d-pad d-dark d-lite">
        <div className="d-wrap">
          <div className="d-eyebrow">{ready ? "Service" : quote ? "사진 견적" : "준비 중 · 사전 상담"}</div>
          <h1 className="d-h1">{s.h1 ?? s.name}</h1>
          <p className="d-lead">{s.lead}</p>
          <div className="d-ctas">
            <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">{ready || quote ? "카톡으로 사진견적 받기" : "카톡으로 사전 상담"} <span className="d-arr">→</span></a>
            <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">전화 상담</a>
            {ready && <a href={NAVER_PLACE} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-ghost">네이버 예약</a>}
          </div>
        </div>
      </section>

      <section className="d-pad">
        <div className="d-wrap d-faq">
          <div>
            <div className="d-eyebrow">About</div>
            <h2 className="d-h2">어떤 서비스인가요</h2>
          </div>
          <div className="d-prose">
            {d.about.map((p) => <p key={p}>{p}</p>)}
            <h3>이런 경우 상담하세요</h3>
            <ul>{d.signs.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="d-pad">
        <div className="d-wrap d-faq">
          <div>
            <div className="d-eyebrow">Scope</div>
            <h2 className="d-h2">작업 범위</h2>
          </div>
          <div className="d-prose">
            <ul>{s.scope.map((x) => <li key={x}>{x}</li>)}</ul>
            <h3>미리 알려드립니다</h3>
            <ul>{s.limits.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </section>

      {d.beforeAfter && (
        <section className="d-pad">
          <div className="d-wrap">
            <div className="d-eyebrow">Before / After</div>
            <h2 className="d-h2">같은 창의 작업 전과 후</h2>
            <div className="d-svc-ba">
              {([["작업 전", d.beforeAfter.before], ["작업 후", d.beforeAfter.after]] as const).map(([label, src]) => (
                <figure key={label}>
                  <div><Image src={src} alt={`${d.beforeAfter!.caption} ${label}`} fill sizes="(max-width: 640px) 100vw, 50vw" /></div>
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
            </div>
            <p className="d-svc-note">{d.beforeAfter.caption}</p>
          </div>
        </section>
      )}

      {prices.length > 0 && (
        <section className="d-pad">
          <div className="d-wrap d-faq">
            <div>
              <div className="d-eyebrow">Price</div>
              <h2 className="d-h2">가격 안내</h2>
            </div>
            <div>
              <dl className="d-svc-price">
                {prices.map((o) => (
                  <div key={o.key}><dt>{o.label}{o.unit ? ` (${o.unit})` : ""}</dt><dd>{manwon(o.price!)}부터</dd></div>
                ))}
              </dl>
              <p className="d-svc-note">시작 가격입니다. 창 크기·구조·오염도를 사진으로 확인한 뒤 방문 전에 최종 금액을 안내합니다.</p>
            </div>
          </div>
        </section>
      )}

      {d.steps.length > 0 && (
        <section className="d-pad">
          <div className="d-wrap d-faq">
            <div>
              <div className="d-eyebrow">Process</div>
              <h2 className="d-h2">{ready || quote ? "진행 순서" : "상담 순서"}</h2>
            </div>
            <ol className="d-svc-steps">
              {d.steps.map((x) => <li key={x.t}><b>{x.t}</b><span>{x.d}</span></li>)}
            </ol>
          </div>
        </section>
      )}

      {d.checks && (
        <section className="d-pad">
          <div className="d-wrap d-faq">
            <div>
              <div className="d-eyebrow">Checklist</div>
              <h2 className="d-h2">견적 비교할 때 확인하세요</h2>
            </div>
            <div>
              <ol className="d-svc-steps">
                {d.checks.map((x) => <li key={x.t}><b>{x.t}</b><span>{x.d}</span></li>)}
              </ol>
              {d.prepare && (
                <div className="d-prose">
                  <h3>방문 전에 준비해 주세요</h3>
                  <ul>{d.prepare.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {s.options.length > 0 && (
        <section className="d-pad d-dark" id="estimate">
          <div className="d-wrap">
            <div className="d-eyebrow">Estimate</div>
            <h2 className="d-h2">{ready || quote ? "선택하고 견적 보내기" : "상담 내용 정리하기"}</h2>
            <p className="d-lead">보내주실 것: {s.photos.join(", ")}</p>
            <DioServiceQuote slug={s.slug} name={s.name} ready={ready} quote={quote} options={s.options.map((o) => ({ key: o.key, label: o.label, price: ready ? o.price : undefined, unit: o.unit, max: o.max }))} photos={s.photos} />
          </div>
        </section>
      )}

      {logs.length > 0 && (
        <section className="d-pad">
          <div className="d-wrap">
            <div className="d-eyebrow">Work Journal</div>
            <h2 className="d-h2">관련 작업 기록</h2>
            <div className="d-logs">
              {logs.map((w) => (
                <a key={w.slug} href={`/reviews/${w.slug}`} className="d-log">
                  <div className="d-log-img">
                    <Image src={workLogCover(w)} alt={w.title} fill sizes="(max-width: 640px) 100vw, 33vw" />
                  </div>
                  <div className="d-log-body">
                    <h3>{w.title}</h3>
                    <p>{workLogSummary(w)}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="d-pad">
        <div className="d-wrap d-faq">
          <div>
            <div className="d-eyebrow">FAQ</div>
            <h2 className="d-h2">자주 묻는 질문</h2>
          </div>
          <div>
            {d.faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}<i /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {quote && (
        <section className="d-pad">
          <div className="d-wrap">
            <div className="d-eyebrow">Area</div>
            <h2 className="d-h2">{s.name} 방문 지역</h2>
            <p className="d-lead">{s.areaNote ?? `${REGIONS.join(", ")} 아파트 문의를 받습니다. 거리와 일정에 따라 가능 여부를 먼저 안내합니다.`}</p>
            <div className="d-svc-more">
              {[["hwaseong", "화성"], ["suwon", "수원"], ["osan", "오산"], ["yongin", "용인"], ["pyeongtaek", "평택"]].map(([path, city]) => <a key={path} href={`/${path}`}>{city} 작업 후기</a>)}
            </div>
          </div>
        </section>
      )}

      <section className="d-pad">
        <div className="d-wrap">
          <h2 className="d-h2">다른 서비스</h2>
          <div className="d-svc-more">
            {others.map((o) => <a key={o.slug} href={`/services/${o.slug}`}>{o.name}{o.status === "판매 가능" || o.status === "견적 상담" ? "" : " · 사전 상담"}</a>)}
            <a href="/services">전체 보기 →</a>
            {s.priceLink && <><a href="/">홈</a><a href="/#pricing">창문청소 가격 안내</a></>}
          </div>
        </div>
      </section>

      <DioFooter />
      <div className="d-mcta">
        <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">전화</a>
        <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">{ready || quote ? "카톡 사진견적" : "카톡 사전 상담"}</a>
      </div>
    </main>
  )
}
