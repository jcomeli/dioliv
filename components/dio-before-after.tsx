"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { cases } from "@/lib/dio-content"

export function DioBeforeAfter() {
  const [idx, setIdx] = useState(0)
  const [x, setX] = useState(50)
  const box = useRef<HTMLDivElement>(null)
  const drag = useRef(false)
  const stopped = useRef(false) // 사용자가 조작하면 안내 애니메이션을 멈춥니다
  const c = cases[idx]

  const setFromClient = (clientX: number) => {
    const r = box.current?.getBoundingClientRect()
    if (!r) return
    setX(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)))
  }

  // 화면에 처음 보일 때 슬라이더를 한 번 살짝 움직여 사용법을 알려줍니다.
  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const t0 = performance.now()
        const tick = (t: number) => {
          const p = Math.min((t - t0) / 1800, 1)
          if (drag.current || stopped.current) return
          setX(50 + Math.sin(p * Math.PI * 2) * 22 * (1 - p))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.5 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const choose = (i: number) => {
    stopped.current = true
    setIdx(i)
    setX(50)
  }

  return (
    <>
      <div className="d-ba-tabs d-rv" role="tablist" aria-label="작업 사례 선택">
        {cases.map((cs, i) => (
          <button key={cs.key} role="tab" aria-selected={i === idx} className={i === idx ? "on" : ""} onClick={() => choose(i)}>
            {cs.name.replace("동탄 ", "")}
          </button>
        ))}
      </div>
      <div
        ref={box}
        className="d-ba d-rv"
        style={{ ["--x" as string]: `${x}%` }}
        onPointerDown={(e) => {
          drag.current = true
          stopped.current = true
          ;(e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId)
          setFromClient(e.clientX)
        }}
        onPointerMove={(e) => drag.current && setFromClient(e.clientX)}
        onPointerUp={() => (drag.current = false)}
      >
        <Image key={`a-${c.key}`} className="d-ba-after" src={c.after} alt={`${c.name} 창문 청소 후`} fill sizes="(max-width: 1280px) 100vw, 1240px" />
        <Image key={`b-${c.key}`} className="d-ba-before" src={c.before} alt={`${c.name} 창문 청소 전`} fill sizes="(max-width: 1280px) 100vw, 1240px" />
        <span className="d-ba-lbl l">Before</span>
        <span className="d-ba-lbl r">After</span>
        <div className="d-ba-bar" />
        <div
          className="d-ba-knob"
          role="slider"
          tabIndex={0}
          aria-label="청소 전후 비교"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(x)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setX((v) => Math.max(0, v - 5))
            if (e.key === "ArrowRight") setX((v) => Math.min(100, v + 5))
          }}
        >
          ‹ ›
        </div>
      </div>
      <div className="d-ba-cap d-rv">
        <span><b>{c.name}</b>{c.desc}</span>
        <span>보정하지 않은 실제 작업 사진입니다</span>
      </div>
    </>
  )
}
