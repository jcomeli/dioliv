"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { KAKAO_CHANNEL } from "@/lib/dio-content"

const links = [
  { href: "/services", label: "서비스" },
  { href: "/#work", label: "작업 사례" },
  { href: "/#estimate", label: "견적" },
  { href: "/#pricing", label: "가격" },
  { href: "/reviews", label: "작업 후기" },
  { href: "/complex", label: "단지 제휴" },
  { href: "/drone", label: "드론 외벽청소" },
  { href: "/academy", label: "창업교육" },
]

export function DioNav() {
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const last = useRef(0)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last.current && y > 400)
      last.current = y
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={`d-nav${hidden && !open ? " is-hidden" : ""}`}>
      <div className="d-wrap d-nav-in">
        <a href="/" className="d-logo" aria-label="DIO 리빙앤디자인 홈">
          <img className="d-logo-img" src="/images/logo-mark.png" alt="DIO 리빙앤디자인" width={274} height={174} />
        </a>
        <nav className="d-menu" aria-label="주요 메뉴">
          {links.map((l) => {
            const on = l.href.startsWith("/#") ? false : pathname === l.href || pathname.startsWith(l.href + "/")
            return (
            <a key={l.href} href={l.href} className={on ? "is-active" : undefined} aria-current={on ? "page" : undefined}>{l.label}</a>
          )})}
        </nav>
        <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer" className="d-btn d-btn-gold d-nav-cta">
          카톡 사진견적 <span className="d-arr">→</span>
        </a>
        <button className="d-burger" aria-label={open ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <i /><i />
        </button>
      </div>
      {open && (
        <div className="d-wrap d-sheet">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </div>
      )}
    </header>
  )
}
