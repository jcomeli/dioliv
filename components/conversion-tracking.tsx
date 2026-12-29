"use client"

import { useEffect } from "react"
import { trackEvent } from "@/lib/analytics"
import { trackNaverLead } from "@/lib/naver-conversion"

/**
 * 링크 목적에 따라 핵심 문의 행동을 GA4 이벤트로 기록합니다.
 * 마크업과 화면은 바꾸지 않고, 동적으로 렌더링되는 모바일 CTA도 함께 측정합니다.
 */
export function ConversionTracking() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null
      const link = target?.closest("a[href]") as HTMLAnchorElement | null
      if (!link) return

      const href = link.getAttribute("href") ?? ""
      // 서비스 상세페이지에서 누른 문의는 어떤 서비스였는지 함께 기록합니다.
      const service = window.location.pathname.match(/^\/services\/([^/]+)/)?.[1] ?? "main"
      const location = link.closest("header")
        ? "header"
        : link.closest("footer")
          ? "footer"
          : "content"

      if (href.startsWith("tel:")) {
        trackEvent("click_phone", { location, service })
        trackNaverLead()
      } else if (href.includes("pf.kakao.com")) {
        trackEvent("click_kakao", { location, service })
        trackNaverLead()
      } else if (href === "#estimate") {
        trackEvent("click_estimate", { location, service })
      } else if (href.includes("naver.me/xExIe66q")) {
        trackEvent("click_naver_place", { location, service })
      }
    }

    document.addEventListener("click", handleClick)
    return () => document.removeEventListener("click", handleClick)
  }, [])

  return null
}
