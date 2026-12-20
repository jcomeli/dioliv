import type { Metadata } from "next"
import Image from "next/image"
import "../dio.css"
import { DioNav } from "@/components/dio-nav"
import { DioReveal } from "@/components/dio-reveal"
import { DioFooter } from "@/components/dio-footer"
import { KAKAO_CHANNEL, PHONE, DAANGN } from "@/lib/dio-content"
import { workLogs, workLogCover, workLogSummary } from "@/lib/work-logs"
import { SITE_NAME } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "창문청소 작업 후기 | 동탄·수원·용인 아파트 현장",
  description: "동탄·화성·수원·용인 아파트 창문청소, 외창청소, 유리창청소 현장 작업 후기. 단지명, 작업 범위, 소요 시간과 작업 전후 사진을 그대로 기록합니다.",
  alternates: { canonical: "/reviews" },
  openGraph: { title: `창문청소 작업 후기 | ${SITE_NAME}`, url: "/reviews", images: [workLogCover(workLogs[0])] },
}

const fmt = (d: string) => d.replaceAll("-", ".")

export default function ReviewsPage() {
  return (
    <main className="dio">
      <DioReveal />
      <DioNav />

      <section className="d-pad d-dark d-lite">
        <div className="d-wrap">
          <div className="d-eyebrow">Work Journal</div>
          <h1 className="d-h1">현장에서 기록한<br /><em>창문청소 작업 후기</em></h1>
          <p className="d-lead">다녀온 단지, 작업 범위, 걸린 시간과 작업 전후 사진을 그대로 남깁니다. 비슷한 집이라면 어떤 결과가 나올지 미리 확인해 보세요.</p>
          <div className="d-lite-meta"><b>{workLogs.length}</b><span>개의 기록 · 최근 {fmt(workLogs[0].date)}</span></div>
        </div>
      </section>

      <section className="d-pad d-pt-sm">
        <div className="d-wrap">
          <div className="d-logs">
            {workLogs.map((w) => (
              <a key={w.slug} href={`/reviews/${w.slug}`} className="d-log d-rv">
                <div className="d-log-img">
                  <Image src={workLogCover(w)} alt={`${w.title} 작업 전후`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                  <span className="d-log-kind">{w.kind === "guide" ? "견적 안내" : "작업 후기"}</span>
                </div>
                <div className="d-log-body">
                  <div className="d-log-meta">{fmt(w.date)}{w.area ? ` · ${w.area}` : ""}</div>
                  <h2>{w.title}</h2>
                  <p>{workLogSummary(w)}</p>
                  <span className="d-more">자세히 보기 →</span>
                </div>
              </a>
            ))}
          </div>
          <p className="d-note d-rv">더 많은 소식은 <a href={DAANGN} target="_blank" rel="noopener noreferrer" className="d-ul">당근 DIO리빙앤디자인</a>에서도 볼 수 있습니다.</p>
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
