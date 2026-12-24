"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import { KAKAO_CHANNEL, windowItems } from "@/lib/dio-content"
import { trackEvent } from "@/lib/analytics"
import { trackNaverLead } from "@/lib/naver-conversion"

const won = (n: number) => n.toLocaleString("ko-KR")

export function DioEstimate() {
  const [qty, setQty] = useState<Record<string, number>>(() => Object.fromEntries(windowItems.map((i) => [i.key, 0])))
  const [shown, setShown] = useState(0)
  const [copied, setCopied] = useState(false)
  const shownRef = useRef(0)

  const total = useMemo(() => windowItems.reduce((a, i) => a + (qty[i.key] || 0) * i.price, 0), [qty])
  const summary = useMemo(
    () => windowItems.filter((i) => qty[i.key]).map((i) => `${i.label} ${qty[i.key]}`).join(", "),
    [qty]
  )

  // 금액이 부드럽게 올라가는 숫자 애니메이션
  useEffect(() => {
    const from = shownRef.current
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - t0) / 500, 1)
      const v = Math.round(from + (total - from) * (1 - Math.pow(1 - p, 3)))
      setShown(v)
      shownRef.current = v
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [total])

  // 아래 예약 양식에 견적 내용을 전달합니다.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("dio:estimate", { detail: summary ? `${summary} / 예상 ${won(total)}원~` : "" }))
  }, [summary, total])

  const change = (k: string, d: number, max = 10) => setQty((q) => ({ ...q, [k]: Math.max(0, Math.min(max, (q[k] || 0) + d)) }))

  const copyAndKakao = async () => {
    const msg = ["[DIO 창문청소 견적 문의]", summary ? `- 선택: ${summary}` : "", total ? `- 예상 금액: ${won(total)}원~` : "", "- 아파트명/평형:", "- 창문 사진 첨부합니다"].filter(Boolean).join("\n")
    try {
      await navigator.clipboard.writeText(msg)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {}
    trackEvent("estimate_copy_kakao", { location: "estimate" })
    trackNaverLead()
    window.open(KAKAO_CHANNEL, "_blank", "noopener,noreferrer")
  }

  return (
    <div className="d-est">
      <div className="d-ai d-rv">
        <span className="d-badge">PHOTO ESTIMATE</span>
        <h3>사진으로 받는 정확한 견적</h3>
        <p>아래 세 가지만 카톡으로 보내 주시면 작업 가능 여부와 금액을 먼저 안내드립니다.</p>
        <ol className="d-photo-list">
          <li><b>01</b>아파트명과 평형</li>
          <li><b>02</b>청소할 창문 전체가 보이는 사진</li>
          <li><b>03</b>창문이 열리는 구조가 보이는 사진</li>
        </ol>
        <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold">
          카톡으로 사진 보내기 <span className="d-arr">→</span>
        </a>
      </div>
      <div className="d-calc d-rv">
        {windowItems.map((i) => (
          <div className="d-row" key={i.key}>
            <div className="d-row-img">{i.image && <Image src={i.image} alt="" width={128} height={88} />}</div>
            <div className="d-row-nm">
              <b>{i.label}</b>
              <span>{i.price / 10000}만원{i.unit ? ` · ${i.unit}` : ""}</span>
            </div>
            <div className="d-step">
              <button type="button" aria-label={`${i.label} 빼기`} onClick={() => change(i.key, -1, i.max)}>−</button>
              <output aria-live="polite">{qty[i.key]}</output>
              <button type="button" aria-label={`${i.label} 더하기`} disabled={qty[i.key] >= (i.max ?? 10)} onClick={() => change(i.key, 1, i.max)}>+</button>
            </div>
          </div>
        ))}
        <div className="d-total">
          <div>
            <small>예상 금액</small>
            <b>{won(shown)}<span>원~</span></b>
          </div>
          <button type="button" className="d-btn d-btn-ink" onClick={copyAndKakao}>
            {copied ? "복사 완료! 카톡에 붙여넣기" : "견적 복사하고 카톡 문의"} <span className="d-arr">→</span>
          </button>
        </div>
        <p className="d-note">일반적인 구조 기준의 시작 가격입니다. 창 크기·구조·개수·오염도에 따라 달라질 수 있으며, 방문 전에 최종 금액을 안내드립니다.</p>
      </div>
    </div>
  )
}
