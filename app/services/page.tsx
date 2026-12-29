import type { Metadata } from "next"
import "../dio.css"
import { DioNav } from "@/components/dio-nav"
import { DioFooter } from "@/components/dio-footer"
import { KAKAO_CHANNEL, PHONE } from "@/lib/dio-content"
import { visibleServices } from "@/lib/services"
import { ogBase } from "@/lib/service-seo"

const title = "동탄 홈케어 서비스 안내 (화성·수원·오산·용인·평택)"
const description = "아파트 창문·상가 유리청소와 방충망·샷시·곰팡이 등 디아이오리빙앤디자인의 홈케어 서비스와 상담 안내입니다."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { ...ogBase, url: "/services", title, description },
  twitter: { card: "summary_large_image", title, description },
}

export default function ServicesPage() {
  return (
    <main className="dio">
      <DioNav />
      <section className="d-pad d-dark d-lite">
        <div className="d-wrap">
          <div className="d-eyebrow">Services</div>
          <h1 className="d-h1">서비스 안내</h1>
          <p className="d-lead">사진을 보내 주시면 작업 가능 여부와 견적을 안내합니다.</p>
        </div>
      </section>
      <section className="d-pad">
        <div className="d-wrap">
          <h2 className="d-h2">전체 서비스</h2>
          <div className="d-svc-list">
            {visibleServices().map((s) => (
              <a key={s.slug} href={`/services/${s.slug}`}>
                <h3>{s.name}{s.status === "판매 가능" || s.status === "견적 상담" ? "" : " · 사전 상담"}</h3>
                <p>{s.lead}</p>
                <span>자세히 보기 →</span>
              </a>
            ))}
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
