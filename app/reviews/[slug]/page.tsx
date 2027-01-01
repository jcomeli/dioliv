import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import { reviewImageSizes } from "@/lib/review-image-sizes"
import "../../dio.css"
import { DioNav } from "@/components/dio-nav"
import { DioReveal } from "@/components/dio-reveal"
import { DioFooter } from "@/components/dio-footer"
import { KAKAO_CHANNEL, PHONE } from "@/lib/dio-content"
import { workLogs, getWorkLog, workLogCover, workLogSummary } from "@/lib/work-logs"
import { SITE_URL, SITE_NAME, BUSINESS } from "@/lib/site-config"

export const dynamicParams = false
export const generateStaticParams = () => workLogs.map((w) => ({ slug: w.slug }))

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const w = getWorkLog((await params).slug)
  if (!w) return {}
  const title = w.title.replace("｜", " | ")
  return {
    title,
    description: workLogSummary(w),
    alternates: { canonical: `/reviews/${w.slug}` },
    openGraph: { type: "article", title: `${title} | ${SITE_NAME}`, description: workLogSummary(w), url: `/reviews/${w.slug}`, images: [workLogCover(w)], publishedTime: w.date },
  }
}

const fmt = (d: string) => d.replaceAll("-", ".")
const isBullet = (p: string) => /^[📍📷🪟①②③④⑤]/u.test(p)

function Body({ paras }: { paras: string[] }) {
  const out: React.ReactNode[] = []
  let list: string[] = []
  const flush = () => { if (list.length) { out.push(<ul key={`l${out.length}`}>{list.map((l) => <li key={l}>{l}</li>)}</ul>); list = [] } }
  paras.forEach((p, i) => {
    if (isBullet(p)) { list.push(p); return }
    flush()
    if (p.startsWith("■")) out.push(<h2 key={i}>{p.replace(/^■\s*/, "")}</h2>)
    else out.push(<p key={i}>{p}</p>)
  })
  flush()
  return <>{out}</>
}

export default async function WorkLogPage({ params }: Props) {
  const w = getWorkLog((await params).slug)
  if (!w) notFound()
  const idx = workLogs.indexOf(w)
  const others = workLogs.filter((x) => x.slug !== w.slug && x.kind === "review").slice(0, 3)
  const isHwaseong = w.kind === "review" && /^(?!.*드론)(?=.*(화성|병점|봉담|반정|향남|산척))/.test(`${w.area} ${w.complex} ${w.title}`)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: w.title,
    description: workLogSummary(w),
    datePublished: w.date,
    image: w.images.length ? w.images.map((i) => SITE_URL + i) : [SITE_URL + workLogCover(w)],
    mainEntityOfPage: `${SITE_URL}/reviews/${w.slug}`,
    author: { "@type": "Organization", name: BUSINESS.name, url: SITE_URL },
    publisher: { "@type": "Organization", name: BUSINESS.name, logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo-mark.png` } },
    ...(w.complex ? { contentLocation: { "@type": "Place", name: `${w.area} ${w.complex}` } } : {}),
  }
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "작업 후기", item: `${SITE_URL}/reviews` },
      { "@type": "ListItem", position: 3, name: w.title, item: `${SITE_URL}/reviews/${w.slug}` },
    ],
  }

  return (
    <main className="dio">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <DioReveal />
      <DioNav />

      <article>
        <header className="d-pad d-dark d-lite d-art-head">
          <div className="d-wrap d-art">
            <nav className="d-crumb" aria-label="현재 위치"><a href="/">홈</a> / <a href="/reviews">작업 후기</a></nav>
            <div className="d-log-meta">{w.kind === "guide" ? "견적 안내" : "작업 후기"} · {fmt(w.date)}</div>
            <h1 className="d-h1 d-h1-sm">{w.title}</h1>
          </div>
        </header>

        <div className="d-pad d-art-pad">
          <div className="d-wrap d-art">
            {w.kind === "review" && (w.complex || w.area) && (
              <dl className="d-facts">
                {w.complex && <div><dt>현장</dt><dd>{w.complex}</dd></div>}
                {w.area && <div><dt>지역</dt><dd>{w.area}</dd></div>}
                {w.scope && <div><dt>작업 범위</dt><dd>{w.scope}</dd></div>}
                {w.time && <div><dt>소요 시간</dt><dd>{w.time}</dd></div>}
              </dl>
            )}
            {w.images.length > 0 && (
              <div className={`d-gallery${w.images.length > 1 ? " d-gallery-2" : ""}`}>
                {w.images.map((src, i) => (
                  <figure key={src}>
                    <Image src={src} alt={`${w.complex || w.title} 창문청소 작업 전후 ${i + 1}`} width={reviewImageSizes[src]?.[0] ?? 1080} height={reviewImageSizes[src]?.[1] ?? 1080} sizes="(max-width: 820px) 100vw, 760px" priority={i === 0} />
                  </figure>
                ))}
              </div>
            )}
            <div className="d-prose"><Body paras={w.paras} /></div>

            <div className="d-art-cta">
              <div>
                <b>비슷한 집이라면, 사진 한 장으로 먼저 확인하세요</b>
                <span>아파트명·평형·창문 사진을 보내주시면 예상 금액을 안내해 드립니다.</span>
              </div>
              <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">카톡 사진견적 <span className="d-arr">→</span></a>
            </div>
            {isHwaseong && (
              <p className="d-note">화성 아파트 창문청소 안내와 다른 작업 후기는 <a href="/hwaseong" className="d-ul">화성 창문청소</a> 페이지에서 볼 수 있습니다.</p>
            )}
            <p className="d-src">이 글은 <a href={w.source} target="_blank" rel="noopener noreferrer" className="d-ul">당근 DIO리빙앤디자인 소식</a>에 {fmt(w.date)} 처음 게시되었습니다.</p>
          </div>
        </div>
      </article>

      <section className="d-pad d-pt0">
        <div className="d-wrap">
          <div className="d-eyebrow">More Journal</div>
          <h2 className="d-h2 d-h2-sm">다른 현장 후기</h2>
          <div className="d-logs">
            {others.map((o) => (
              <a key={o.slug} href={`/reviews/${o.slug}`} className="d-log">
                <div className="d-log-img"><Image src={workLogCover(o)} alt={`${o.title} 작업 전후`} fill sizes="(max-width: 640px) 100vw, 33vw" /></div>
                <div className="d-log-body"><div className="d-log-meta">{fmt(o.date)}{o.area ? ` · ${o.area}` : ""}</div><h3>{o.title}</h3></div>
              </a>
            ))}
          </div>
          <div className="d-pager">
            {idx > 0 ? <a href={`/reviews/${workLogs[idx - 1].slug}`}>← 최근 글</a> : <span />}
            <a href="/reviews">전체 후기 보기</a>
            {idx < workLogs.length - 1 ? <a href={`/reviews/${workLogs[idx + 1].slug}`}>이전 글 →</a> : <span />}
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
