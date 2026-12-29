import type { Metadata } from "next"
import "../dio.css"
import { DioNav } from "@/components/dio-nav"
import { DioFooter } from "@/components/dio-footer"
import { KAKAO_CHANNEL, PHONE } from "@/lib/dio-content"
import { visibleServices } from "@/lib/services"

export const metadata: Metadata = {
  title: "서비스 안내",
  description: "디아이오리빙앤디자인의 창문청소, 상가 유리청소 안내입니다.",
  alternates: { canonical: "/services" },
  // 대표 승인 전에는 검색에 노출하지 않습니다.
  robots: { index: false, follow: true },
}

export default function ServicesPage() {
  const list = visibleServices()
  const ready = list.filter((s) => s.status === "판매 가능")
  const rest = list.filter((s) => s.status !== "판매 가능")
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
      {[
        { title: "지금 신청할 수 있는 서비스", items: ready },
        { title: "준비 중 · 사전 상담", items: rest },
      ].filter((g) => g.items.length > 0).map((g) => (
        <section className="d-pad" key={g.title}>
          <div className="d-wrap">
            <h2 className="d-h2">{g.title}</h2>
            <div className="d-svc-list">
              {g.items.map((s) => (
                <a key={s.slug} href={`/services/${s.slug}`}>
                  <h3>{s.name}</h3>
                  <p>{s.lead}</p>
                  <span>자세히 보기 →</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      ))}
      <DioFooter />
      <div className="d-mcta">
        <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">전화</a>
        <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">카톡 사진견적</a>
      </div>
    </main>
  )
}
