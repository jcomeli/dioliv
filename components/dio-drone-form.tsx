"use client"

import { useState } from "react"
import { KAKAO_CHANNEL } from "@/lib/dio-content"
import { trackEvent } from "@/lib/analytics"
import { trackNaverLead } from "@/lib/naver-conversion"

/** 드론 외벽청소 현장 검토 문의. 입력 내용을 복사한 뒤 카카오톡 채널을 엽니다. */
export function DioDroneForm() {
  const [region, setRegion] = useState("")
  const [building, setBuilding] = useState("")
  const [floors, setFloors] = useState("")
  const [toast, setToast] = useState("")

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const msg = ["[드론 외벽청소 문의]", region && `- 지역/주소: ${region}`, building && `- 건물 유형: ${building}`, floors && `- 대략 높이: ${floors}`, "- 건물 사진은 이어서 보내드릴게요"].filter(Boolean).join("\n")
    try {
      await navigator.clipboard.writeText(msg)
      setToast("문의 내용이 복사됐어요. 카톡 창에 붙여넣고 건물 사진을 보내 주세요.")
    } catch {
      setToast("카톡 창이 열립니다. 주소와 건물 사진을 보내 주세요.")
    }
    setTimeout(() => setToast(""), 4000)
    trackEvent("drone_inquiry_kakao", { location: "drone" })
    trackNaverLead()
    window.open(KAKAO_CHANNEL, "_blank", "noopener,noreferrer")
  }

  return (
    <>
      <form className="d-form d-rv" onSubmit={submit}>
        <div className="d-f d-full">
          <label htmlFor="dr-region">지역 또는 건물 주소</label>
          <input id="dr-region" required placeholder="예) 경기도 화성시 동탄대로" value={region} onChange={(e) => setRegion(e.target.value)} />
        </div>
        <div className="d-f">
          <label htmlFor="dr-building">건물 유형</label>
          <select id="dr-building" value={building} onChange={(e) => setBuilding(e.target.value)}>
            <option value="">선택해 주세요</option>
            {["아파트", "주상복합", "오피스·상가", "태양광 패널", "기타"].map((v) => <option key={v}>{v}</option>)}
          </select>
        </div>
        <div className="d-f">
          <label htmlFor="dr-floors">대략적인 높이</label>
          <input id="dr-floors" placeholder="예) 20층 / 약 60m" value={floors} onChange={(e) => setFloors(e.target.value)} />
        </div>
        <button className="d-btn d-btn-gold d-full" type="submit">내용 복사 후 카톡 문의 <span className="d-arr">→</span></button>
        <p className="d-consent">버튼을 누르면 입력 내용이 복사되고 DIO 카카오톡 채널이 열립니다.</p>
      </form>
      <div className={`d-toast${toast ? " on" : ""}`} role="status">{toast}</div>
    </>
  )
}
