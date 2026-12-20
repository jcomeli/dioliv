"use client"

import { useState } from "react"
import { KAKAO_CHANNEL } from "@/lib/dio-content"
import { trackEvent } from "@/lib/analytics"
import { trackNaverLead } from "@/lib/naver-conversion"

const TYPES = ["전문 창업", "기존 청소업에 추가", "직장인 투잡", "아직 고민 중"]

/** 창업교육 상담 신청. 입력 내용을 복사한 뒤 카카오톡 채널을 엽니다. */
export function DioAcademyForm() {
  const [region, setRegion] = useState("")
  const [type, setType] = useState(TYPES[0])
  const [exp, setExp] = useState("")
  const [toast, setToast] = useState("")

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const msg = ["[유리창청소 창업교육 상담]", `- 활동 희망 지역: ${region}`, `- 희망 형태: ${type}`, exp && `- 청소 경험: ${exp}`].filter(Boolean).join("\n")
    try {
      await navigator.clipboard.writeText(msg)
      setToast("상담 내용이 복사됐어요. 카톡 창에 붙여넣어 보내 주세요.")
    } catch {
      setToast("카톡 창이 열립니다. 희망 지역과 형태를 남겨 주세요.")
    }
    setTimeout(() => setToast(""), 4000)
    trackEvent("academy_inquiry_kakao", { location: "academy" })
    trackNaverLead()
    window.open(KAKAO_CHANNEL, "_blank", "noopener,noreferrer")
  }

  return (
    <>
      <form className="d-form d-rv" onSubmit={submit}>
        <div className="d-f d-full">
          <label htmlFor="ac-region">활동 희망 지역</label>
          <input id="ac-region" required placeholder="예) 화성 동탄, 수원 영통" value={region} onChange={(e) => setRegion(e.target.value)} />
        </div>
        <div className="d-f">
          <label htmlFor="ac-type">희망 형태</label>
          <select id="ac-type" value={type} onChange={(e) => setType(e.target.value)}>
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="d-f">
          <label htmlFor="ac-exp">청소 관련 경험</label>
          <input id="ac-exp" placeholder="예) 없음 / 입주청소 2년" value={exp} onChange={(e) => setExp(e.target.value)} />
        </div>
        <button className="d-btn d-btn-gold d-full" type="submit">내용 복사 후 카톡 상담 <span className="d-arr">→</span></button>
        <p className="d-consent">버튼을 누르면 입력 내용이 복사되고 DIO 카카오톡 채널이 열립니다.</p>
      </form>
      <div className={`d-toast${toast ? " on" : ""}`} role="status">{toast}</div>
    </>
  )
}
