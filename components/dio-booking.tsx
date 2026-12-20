"use client"

import { useEffect, useState } from "react"
import { KAKAO_CHANNEL, servedComplexes } from "@/lib/dio-content"
import { trackEvent } from "@/lib/analytics"
import { trackNaverLead } from "@/lib/naver-conversion"

/**
 * 예약 문의 양식. 서버 없이 동작하도록, 입력 내용을 정리해 복사한 뒤 카카오톡 채널을 엽니다.
 * (추후 알림톡·DB 연동 시 onSubmit만 바꾸면 됩니다.)
 */
export function DioBooking() {
  const [apt, setApt] = useState("")
  const [size, setSize] = useState("30평대")
  const [date, setDate] = useState("")
  const [memo, setMemo] = useState("")
  const [toast, setToast] = useState("")

  useEffect(() => {
    const h = (e: Event) => {
      const v = (e as CustomEvent<string>).detail
      if (v) setMemo(v)
    }
    window.addEventListener("dio:estimate", h)
    return () => window.removeEventListener("dio:estimate", h)
  }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const msg = [
      "[DIO 창문청소 예약 문의]",
      `- 아파트명: ${apt}`,
      `- 평형: ${size}`,
      date ? `- 희망 날짜: ${date}` : "",
      memo ? `- 요청 사항: ${memo}` : "",
      "- 창문 사진은 이어서 보내드릴게요",
    ].filter(Boolean).join("\n")
    try {
      await navigator.clipboard.writeText(msg)
      setToast("문의 내용이 복사됐어요. 카톡 창에 붙여넣고 사진만 보내 주세요.")
    } catch {
      setToast("카톡 창이 열립니다. 아파트명과 평형, 사진을 보내 주세요.")
    }
    setTimeout(() => setToast(""), 4000)
    trackEvent("booking_submit_kakao", { location: "booking" })
    trackNaverLead()
    window.open(KAKAO_CHANNEL, "_blank", "noopener,noreferrer")
  }

  return (
    <>
      <form className="d-form d-rv" onSubmit={submit}>
        <div className="d-f">
          <label htmlFor="b-apt">아파트명</label>
          <input id="b-apt" required placeholder="예) 동탄역 롯데캐슬" list="d-apts" value={apt} onChange={(e) => setApt(e.target.value)} />
          <datalist id="d-apts">{servedComplexes.map((n) => <option key={n} value={n} />)}</datalist>
        </div>
        <div className="d-f">
          <label htmlFor="b-size">평형</label>
          <select id="b-size" value={size} onChange={(e) => setSize(e.target.value)}>
            {["20평대", "30평대", "40평대", "50평대 이상", "상가·매장"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="d-f d-full">
          <label htmlFor="b-date">희망 날짜</label>
          <input id="b-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="d-f d-full">
          <label htmlFor="b-memo">요청 사항 · 예상 견적</label>
          <textarea id="b-memo" placeholder="거실창 1, 방창 2 / 방충망도 함께 원해요" value={memo} onChange={(e) => setMemo(e.target.value)} />
        </div>
        <button className="d-btn d-btn-gold d-full" type="submit">카톡으로 예약 문의 보내기 <span className="d-arr">→</span></button>
        <p className="d-consent">버튼을 누르면 입력 내용이 복사되고 DIO 카카오톡 채널이 열립니다.</p>
      </form>
      <div className={`d-toast${toast ? " on" : ""}`} role="status">{toast}</div>
    </>
  )
}
