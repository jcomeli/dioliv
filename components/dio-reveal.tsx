"use client"

import { useEffect } from "react"

/** 스크롤 시 섹션이 부드럽게 나타나는 효과. JS가 없거나 검색엔진에서는 내용이 그대로 보입니다. */
export function DioReveal() {
  useEffect(() => {
    const root = document.querySelector(".dio")
    if (!root) return
    root.classList.add("is-js")
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("on")
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    )
    root.querySelectorAll(".d-rv").forEach((el, i) => {
      ;(el as HTMLElement).style.transitionDelay = `${(i % 4) * 90}ms`
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return null
}
