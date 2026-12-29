import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import "../../dio.css"
import { DioNav } from "@/components/dio-nav"
import { DioFooter } from "@/components/dio-footer"
import { DioServiceQuote } from "@/components/dio-service-quote"
import { KAKAO_CHANNEL, PHONE, NAVER_PLACE } from "@/lib/dio-content"
import { getService, visibleServices } from "@/lib/services"
import { workLogs, workLogCover, workLogSummary } from "@/lib/work-logs"

export const dynamicParams = false
export const generateStaticParams = () => visibleServices().map((s) => ({ slug: s.slug }))

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug)
  if (!s) return {}
  return {
    title: s.name,
    description: s.lead,
    alternates: { canonical: `/services/${s.slug}` },
    // 대표 승인 전에는 검색에 노출하지 않습니다.
    robots: { index: false, follow: true },
  }
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug)
  if (!s) notFound()
  const ready = s.status === "판매 가능"
  const logs = s.logMatch ? workLogs.filter((w) => w.kind === "review" && s.logMatch!.test(w.scope)).slice(0, 3) : []

  return (
    <main className="dio">
      <DioNav />

      <section className="d-pad d-dark d-lite">
        <div className="d-wrap">
          <div className="d-eyebrow">{ready ? "Service" : "준비 중 · 사전 상담"}</div>
          <h1 className="d-h1">{s.name}</h1>
          <p className="d-lead">{s.lead}</p>
          <div className="d-ctas">
            <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">{ready ? "카톡으로 사진견적 받기" : "카톡으로 사전 상담"} <span className="d-arr">→</span></a>
            <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">전화 상담</a>
            {ready && <a href={NAVER_PLACE} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-ghost">네이버 예약</a>}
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

      {s.options.length > 0 && (
        <section className="d-pad d-dark" id="estimate">
          <div className="d-wrap">
            <div className="d-eyebrow">Estimate</div>
            <h2 className="d-h2">{ready ? "선택하고 견적 보내기" : "상담 내용 정리하기"}</h2>
            <p className="d-lead">보내주실 것: {s.photos.join(", ")}</p>
            <DioServiceQuote slug={s.slug} name={s.name} ready={ready} options={s.options.map((o) => ({ key: o.key, label: o.label, price: ready ? o.price : undefined, unit: o.unit, max: o.max }))} photos={s.photos} />
          </div>
        </section>
      )}

      {logs.length > 0 && (
        <section className="d-pad">
          <div className="d-wrap">
            <div className="d-eyebrow">Work Journal</div>
            <h2 className="d-h2">실제 작업 전후</h2>
            <div className="d-logs">
              {logs.map((w) => (
                <a key={w.slug} href={`/reviews/${w.slug}`} className="d-log">
                  <div className="d-log-img">
                    <Image src={workLogCover(w)} alt={`${w.title} 작업 전후`} fill sizes="(max-width: 640px) 100vw, 33vw" />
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
            {s.faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}<i /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <DioFooter />
      <div className="d-mcta">
        <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">전화</a>
        <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">{ready ? "카톡 사진견적" : "카톡 사전 상담"}</a>
      </div>
    </main>
  )
}
