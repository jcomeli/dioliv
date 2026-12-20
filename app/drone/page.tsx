import Image from "next/image"
import "../dio.css"
import { DioNav } from "@/components/dio-nav"
import { DioReveal } from "@/components/dio-reveal"
import { DioFooter } from "@/components/dio-footer"
import { DioDroneForm } from "@/components/dio-drone-form"
import { KAKAO_CHANNEL, PHONE } from "@/lib/dio-content"

const useCases = [
  { t: "아파트·주상복합", d: "고층 외벽과 공용부 유리의 오염 상태를 현장 조건에 맞춰 검토합니다." },
  { t: "오피스·상업시설", d: "영업과 보행 동선을 고려해 구간별 작업 순서와 통제 범위를 제안합니다." },
  { t: "태양광 패널·기타", d: "접근이 어려운 넓은 면적도 구조와 설비 조건을 확인한 뒤 안내합니다." },
]
const safety = [
  { t: "풍속·기상 확인", d: "강풍·우천·결빙 등 기준에 맞지 않으면 작업을 연기합니다." },
  { t: "통제 구역 설정", d: "작업 구간 주변 보행 동선을 확인해 통제 범위를 정합니다." },
  { t: "비행 환경 점검", d: "주변 장애물과 비행 가능 구역을 확인한 뒤 진행합니다." },
  { t: "구간별 검수", d: "테스트 구간부터 확인하고 결과를 구간별로 점검합니다." },
]
const process = [
  { t: "사진·주소로 사전 진단", d: "건물 전경, 높이, 작업 희망 구간을 보내주시면 적용 가능성을 먼저 확인합니다." },
  { t: "현장 조사·안전 계획", d: "풍속, 비행 공간, 보행 동선과 주변 시설을 살펴 작업 방식과 통제 계획을 세웁니다." },
  { t: "구간별 세척·검수", d: "테스트 구간을 확인한 뒤 본 작업을 진행하고 결과를 구간별로 점검합니다." },
]
const videos = [
  { id: "-zE76MSUiTg", title: "DIO 창문청소 메인 영상", label: "메인 영상", d: "DIO 창문청소 소개 영상" },
  { id: "ItvWOSaL7-A", title: "DIO 창문청소 작업과정 영상", label: "작업과정 영상", d: "현장 작업 과정을 영상으로 확인하세요" },
]
const faqs = [
  ["모든 건물에 드론 작업이 가능한가요?", "아닙니다. 건물 구조, 주변 장애물, 비행 가능 구역과 기상 조건을 사전에 확인한 뒤 가능 여부를 안내합니다."],
  ["촬영 영상은 저장하나요?", "작업 확인을 위한 실시간 화면을 사용하며, 별도 협의가 없는 경우 촬영물을 저장하지 않는 것을 원칙으로 합니다."],
  ["비나 바람이 강해도 작업하나요?", "안전 기준에 맞지 않는 강풍·우천·결빙 상황에서는 작업을 연기하거나 중단합니다."],
  ["견적에 필요한 자료는 무엇인가요?", "건물 주소, 전체 외관 사진, 대략적인 층수와 청소 희망 면을 보내주시면 빠르게 1차 검토할 수 있습니다."],
]

export default function DronePage() {
  return (
    <main className="dio">
      <DioReveal />
      <DioNav />

      <section className="d-hero d-hero-sub">
        <div className="d-hero-flip"><Image className="d-hero-img" src="/images/drone-jtc10.jpg" alt="JTC10 드론이 건물 외벽에 세정제를 분사하는 모습" fill priority sizes="100vw" /></div>
        <div className="d-hero-shade" />
        <div className="d-hero-c">
          <div className="d-wrap">
            <span className="d-tag"><i />Drone Cleaning · 현장 진단부터 시작하는 외벽청소</span>
            <h1>고층 외벽의 새로운 접근,<br /><em>드론으로 더 효율적으로.</em></h1>
            <p className="d-sub">건물 구조와 주변 환경을 먼저 진단하고, 드론 적용 가능 구간과 안전한 작업 계획을 제안합니다.</p>
            <div className="d-ctas">
              <a href="#inquiry" className="d-btn d-btn-gold">현장 검토 요청하기 <span className="d-arr">→</span></a>
              <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">전화 상담</a>
            </div>
            <div className="d-hero-meta">
              <div><b>전국</b><span>현장 검토 가능</span></div>
              <div><b>국가기술자격 2종</b><span>산업안전기사 · 산업위생관리기사</span></div>
              <div><b>안전 우선</b><span>기상·현장 기준 확인</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="d-pad">
        <div className="d-wrap">
          <div className="d-rv">
            <div className="d-eyebrow">Where It Works</div>
            <h2 className="d-h2">높고 넓어 접근이 어려운 곳,<br />현장부터 살펴봅니다</h2>
          </div>
          <div className="d-benefits">
            {useCases.map((u, i) => (
              <article key={u.t} className="d-benefit d-rv">
                <div className="d-benefit-top"><span className="d-n-sm">0{i + 1}</span></div>
                <h3>{u.t}</h3>
                <p>{u.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="d-pad d-pt0">
        <div className="d-wrap">
          <div className="d-rv">
            <div className="d-eyebrow">Safety First</div>
            <h2 className="d-h2">빠른 작업보다,<br />가능한 조건을 먼저</h2>
            <p className="d-lead">드론 외벽청소는 현장마다 조건이 다릅니다. 가능 여부를 먼저 판단하고 안전 계획이 갖춰진 구간만 진행합니다.</p>
          </div>
          <div className="d-trust d-rv">
            {safety.map((s, i) => (
              <div key={s.t}><span className="d-ic">0{i + 1}</span><h4>{s.t}</h4><p>{s.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="d-pad d-dark">
        <div className="d-wrap">
          <div className="d-rv">
            <div className="d-eyebrow">Process</div>
            <h2 className="d-h2">진단부터 검수까지,<br />세 단계로 진행합니다</h2>
          </div>
          <div className="d-proc d-proc-3">
            {process.map((s, i) => (
              <div key={s.t} className="d-rv"><span className="d-n">0{i + 1}</span><h4>{s.t}</h4><p>{s.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="d-pad" id="video">
        <div className="d-wrap">
          <div className="d-rv">
            <div className="d-eyebrow">Video</div>
            <h2 className="d-h2">영상으로 보는<br />DIO 드론청소</h2>
          </div>
          <div className="d-videos">
            {videos.map((v) => (
              <figure key={v.id} className="d-video d-rv">
                <div className="d-video-frame">
                  <iframe src={`https://www.youtube.com/embed/${v.id}?rel=0`} title={v.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
                </div>
                <figcaption><b>{v.label}</b><span>{v.d}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="d-pad d-dark" id="inquiry">
        <div className="d-wrap d-book">
          <div className="d-rv">
            <div className="d-eyebrow">Site Review</div>
            <h2 className="d-h2">주소와 사진이면,<br />1차 검토가 시작됩니다</h2>
            <p className="d-lead">아래 내용을 남긴 뒤 카카오톡으로 건물 전체 사진과 청소 희망 구간을 보내주세요.</p>
            <div className="d-contact">
              {["건물 전체가 보이는 외관 사진", "청소가 필요한 면과 오염 상태", "희망 일정 또는 작업 시기"].map((v, i) => (
                <div key={v} className="d-check"><b>0{i + 1}</b><span>{v}</span></div>
              ))}
            </div>
          </div>
          <DioDroneForm />
        </div>
      </section>

      <section className="d-pad">
        <div className="d-wrap d-faq">
          <div className="d-rv">
            <div className="d-eyebrow">FAQ</div>
            <h2 className="d-h2">검토 전에<br />궁금한 내용</h2>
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
          <div className="d-eyebrow d-center">Ask DIO</div>
          <h2 className="d-h2">우리 건물도 가능한지,<br />먼저 확인해 보세요</h2>
          <p className="d-lead">현장 조건을 검토한 뒤 적용 가능 구간과 다음 절차를 안내합니다.</p>
          <div className="d-ctas">
            <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">카톡으로 드론 외벽청소 상담 <span className="d-arr">→</span></a>
            <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">전화 상담</a>
          </div>
        </div>
      </section>

      <DioFooter />

      <div className="d-mcta">
        <a href={`tel:${PHONE}`} className="d-btn d-btn-ghost">전화</a>
        <a href="#inquiry" className="d-btn d-btn-gold">현장 문의</a>
      </div>
    </main>
  )
}
