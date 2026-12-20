"use client"

import { useEffect, useRef } from "react"

/**
 * 첫 화면 연출: 뿌옇게 김 서린 유리를 스퀴지로 닦아내듯 걷어내며 선명한 전망을 보여줍니다.
 * 움직임 줄이기 설정을 켠 사용자에게는 연출을 생략합니다.
 */
export function DioHeroFog({ src }: { src: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cv.remove()
      return
    }
    const ctx = cv.getContext("2d")
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let done = false
    let last: { x: number; y: number } | null = null
    let raf = 0
    const img = new Image()
    img.src = src

    const cover = (iw: number, ih: number): [number, number, number, number] => {
      const s = Math.max(w / iw, h / ih)
      return [(w - iw * s) / 2, (h - ih * s) / 2, iw * s, ih * s]
    }
    const paint = () => {
      w = cv.clientWidth
      h = cv.clientHeight
      cv.width = w * dpr
      cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalCompositeOperation = "source-over"
      if (img.complete && img.naturalWidth) {
        ctx.filter = "blur(10px) saturate(.4) brightness(1.15)"
        ctx.drawImage(img, ...cover(img.naturalWidth, img.naturalHeight))
        ctx.filter = "none"
      } else {
        ctx.fillStyle = "#3a3f46"
        ctx.fillRect(0, 0, w, h)
      }
      ctx.fillStyle = "rgba(210,214,218,.55)"
      ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < 260; i++) {
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.18})`
        ctx.beginPath()
        ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 7 + 1, 0, 7)
        ctx.fill()
      }
    }
    const wipe = (x: number, y: number, r: number) => {
      ctx.globalCompositeOperation = "destination-out"
      const g = ctx.createRadialGradient(x, y, r * 0.35, x, y, r)
      g.addColorStop(0, "rgba(0,0,0,1)")
      g.addColorStop(1, "rgba(0,0,0,0)")
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(x, y, r, 0, 7)
      ctx.fill()
    }
    const line = (a: { x: number; y: number }, b: { x: number; y: number }, r: number) => {
      const n = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y) / 12)
      for (let i = 0; i <= n; i++) wipe(a.x + ((b.x - a.x) * i) / n, a.y + ((b.y - a.y) * i) / n, r)
    }
    const finish = () => {
      done = true
      cv.style.transition = "opacity 1.4s ease"
      cv.style.opacity = "0"
      window.setTimeout(() => cv.remove(), 1500)
    }
    const intro = () => {
      const rows = 4
      const t0 = performance.now()
      const dur = 2300
      let prev: { x: number; y: number } | null = null
      const step = (t: number) => {
        const p = Math.min((t - t0) / dur, 1)
        const seg = p * rows
        const row = Math.min(Math.floor(seg), rows - 1)
        const f = seg - row
        const pt = { x: row % 2 ? w * (1 - f) : w * f, y: (h * (row + 0.5)) / rows }
        if (prev) line(prev, pt, (h / rows) * 0.95)
        prev = pt
        if (p < 1) raf = requestAnimationFrame(step)
        else finish()
      }
      raf = requestAnimationFrame(step)
    }
    const onMove = (e: PointerEvent) => {
      if (done) return
      const p = { x: e.offsetX, y: e.offsetY }
      if (last) line(last, p, 80)
      last = p
    }
    const onLeave = () => (last = null)
    cv.addEventListener("pointermove", onMove)
    cv.addEventListener("pointerleave", onLeave)

    let timer = 0
    const start = () => {
      paint()
      timer = window.setTimeout(intro, 600)
    }
    if (img.complete) start()
    else {
      img.onload = start
      img.onerror = start
    }
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      cv.removeEventListener("pointermove", onMove)
      cv.removeEventListener("pointerleave", onLeave)
    }
  }, [src])

  return <canvas ref={ref} className="d-fog" aria-hidden="true" />
}
