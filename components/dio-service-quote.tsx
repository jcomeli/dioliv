"use client"

import { useState } from "react"
import { KAKAO_CHANNEL } from "@/lib/dio-content"
import { trackEvent } from "@/lib/analytics"
import { trackNaverLead } from "@/lib/naver-conversion"

type Option = { key: string; label: string; price?: number; unit?: string; max?: number }

/** 서비스·옵션을 고르면 문의 문구를 만들어 복사하고 카카오톡을 엽니다. 가격이 있는 항목만 합산합니다. */
export function DioServiceQuote({ slug, name, ready, quote = false, options, photos }: { slug: string; name: string; ready: boolean; quote?: boolean; options: Option[]; photos: string[] }) {
  const [qty, setQty] = useState<Record<string, number>>({})
  const [copied, setCopied] = useState(false)
  const picked = options.filter((o) => qty[o.key])
  const total = picked.reduce((a, o) => a + (o.price ?? 0) * qty[o.key], 0)
  const change = (o: Option, d: number) => setQty((q) => ({ ...q, [o.key]: Math.max(0, Math.min(o.max ?? 10, (q[o.key] || 0) + d)) }))

  const send = async () => {
    const msg = [
      `[DIO ${name} ${ready || quote ? "견적 문의" : "사전 상담"}]`,
      picked.length ? `- 선택: ${picked.map((o) => `${o.label} ${qty[o.key]}`).join(", ")}` : "",
      total ? `- 예상 금액: ${total.toLocaleString("ko-KR")}원~` : "",
      ...photos.map((p) => `- ${p}: `),
    ].filter(Boolean).join("\n")
    try {
      await navigator.clipboard.writeText(msg)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {}
    trackEvent("service_quote_copy", { service: slug })
    if (ready || quote) trackNaverLead()
    window.open(KAKAO_CHANNEL, "_blank", "noopener,noreferrer")
  }

  return (
    <div className="d-calc d-svc-calc">
      {options.map((o) => (
        <div className="d-row" key={o.key}>
          <div className="d-row-nm">
            <b>{o.label}</b>
            <span>{o.price ? `${o.price / 10000}만원~${o.unit ? ` · ${o.unit}` : ""}` : "사진 확인 후 견적"}</span>
          </div>
          <div className="d-step">
            <button type="button" aria-label={`${o.label} 빼기`} onClick={() => change(o, -1)}>−</button>
            <output aria-live="polite">{qty[o.key] || 0}</output>
            <button type="button" aria-label={`${o.label} 더하기`} onClick={() => change(o, 1)}>+</button>
          </div>
        </div>
      ))}
      <div className="d-total">
        <div>
          <small>{total ? "예상 금액" : "금액"}</small>
          <b>{total ? <>{total.toLocaleString("ko-KR")}<span>원~</span></> : <span>사진 확인 후 안내</span>}</b>
        </div>
        <button type="button" className="d-btn d-btn-ink" onClick={send}>
          {copied ? "복사 완료! 카톡에 붙여넣기" : "내용 복사하고 카톡 문의"} <span className="d-arr">→</span>
        </button>
      </div>
      <p className="d-note">{ready ? "시작 가격 기준입니다. 방문 전에 최종 금액을 안내드립니다." : quote ? "사진 확인 후 금액을 안내드립니다. 이 문의는 예약이 아닙니다." : "준비 중인 서비스라 예약과 결제는 받지 않습니다."}</p>
    </div>
  )
}
