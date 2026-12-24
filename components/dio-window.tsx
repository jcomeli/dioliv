"use client"

import { useEffect, useRef, useState } from "react"
import { cases } from "@/lib/dio-content"

const COLS = 32
const ROWS = 18

/**
 * 첫 화면의 창: 창문로봇으로 문지른 자리만 청소 후 모습으로 바뀝니다.
 * 청소 전 사진을 유리 위에 그려 두고, 로봇이 지나간 자리를 지웁니다.
 */
export function DioWindow() {
  const [idx, setIdx] = useState(0)
  const [state, setState] = useState("창을 닦아보세요")
  const [done, setDone] = useState(false)
  const view = useRef<HTMLDivElement>(null)
  const glass = useRef<HTMLCanvasElement>(null)
  const bot = useRef<HTMLDivElement>(null)
  const api = useRef({ auto: () => {}, reset: () => {} })
  const c = cases[idx]

  useEffect(() => {
    const box = view.current
    const canvas = glass.current
    const robot = bot.current
    const ctx = canvas?.getContext("2d")
    if (!box || !canvas || !robot || !ctx) return

    const before = new Image()
    let cleaned = new Set<number>()
    let last: { x: number; y: number } | null = null
    let run = 0
    let finished = false
    let width = box.clientWidth

    const size = () => Math.max(84, Math.min(136, box.clientWidth * 0.1))
    const place = (x: number, y: number) => {
      const s = size()
      x = Math.max(s / 2, Math.min(box.clientWidth - s / 2, x))
      y = Math.max(s / 2, Math.min(box.clientHeight - s / 2, y))
      robot.style.width = robot.style.height = `${s}px`
      robot.style.transform = `translate(${x - s / 2}px,${y - s / 2}px)`
      return { x, y }
    }
    const finish = () => {
      finished = true
      setDone(true)
      setState("청소 완료")
    }
    const paint = () => {
      cancelAnimationFrame(run)
      const w = box.clientWidth
      const h = box.clientHeight
      const d = window.devicePixelRatio || 1
      if (!w || !before.complete || !before.naturalWidth) return
      canvas.width = w * d
      canvas.height = h * d
      ctx.setTransform(d, 0, 0, d, 0, 0)
      // 두 사진은 크기와 위치가 같으므로 같은 방식(가운데 채우기)으로 그립니다.
      const k = Math.max(w / before.naturalWidth, h / before.naturalHeight)
      const iw = before.naturalWidth * k
      const ih = before.naturalHeight * k
      ctx.globalCompositeOperation = "source-over"
      ctx.drawImage(before, (w - iw) / 2, (h - ih) / 2, iw, ih)
      cleaned = new Set()
      last = null
      finished = false
      setDone(false)
      setState("창을 닦아보세요")
      intro()
    }
    // 처음에는 오른쪽 절반을 먼저 닦아, 같은 창의 청소 전과 후를 나란히 보여 줍니다.
    const intro = () => {
      const w = box.clientWidth
      const h = box.clientHeight
      const s = size()
      const split = w * (w > 1024 ? 0.55 : 0.5)
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      const t0 = performance.now()
      const tick = (t: number) => {
        const p = still ? 1 : Math.max(0, Math.min(1, (t - t0) / 1600))
        const edge = split + (w - split) * (1 - p) // 오른쪽에서 왼쪽으로 닦아 옵니다.
        ctx.globalCompositeOperation = "destination-out"
        ctx.fillStyle = "#000"
        ctx.fillRect(edge, 0, w - edge, h)
        for (let i = 0; i < COLS; i++)
          if (((i + 0.5) * w) / COLS >= edge) for (let j = 0; j < ROWS; j++) cleaned.add(i + j * COLS)
        place(edge, h * (0.5 + 0.12 * Math.sin(p * Math.PI * 3)))
        if (p < 1) run = requestAnimationFrame(tick)
      }
      run = requestAnimationFrame(tick)
    }
    const stamp = (x: number, y: number) => {
      const s = size()
      const w = box.clientWidth
      const h = box.clientHeight
      ctx.globalCompositeOperation = "destination-out"
      // 닦인 가장자리가 네모나게 끊기지 않도록 부드럽게 지웁니다.
      ctx.fillStyle = "#000"
      ctx.shadowColor = "#000"
      ctx.shadowBlur = 28 * (window.devicePixelRatio || 1)
      ctx.beginPath()
      ctx.roundRect(x - s / 2 + 6, y - s / 2 + 6, s - 12, s - 12, s * 0.28)
      ctx.fill()
      ctx.shadowBlur = 0
      for (let i = 0; i < COLS; i++)
        for (let j = 0; j < ROWS; j++)
          if (Math.abs(((i + 0.5) * w) / COLS - x) <= s / 2 && Math.abs(((j + 0.5) * h) / ROWS - y) <= s / 2)
            cleaned.add(i + j * COLS)
    }
    const move = (px: number, py: number, limit: boolean) => {
      const to = place(px, py)
      const from = last || to
      const n = Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / 8) || 1
      for (let i = 0; i <= n; i++) stamp(from.x + ((to.x - from.x) * i) / n, from.y + ((to.y - from.y) * i) / n)
      last = to
      if (finished) return
      const pct = Math.round((cleaned.size / (COLS * ROWS)) * 100)
      if (limit && pct >= 70) finish()
      else setState(`${pct}% 닦았어요`)
    }
    const wipe = (e: PointerEvent) => {
      cancelAnimationFrame(run)
      const b = canvas.getBoundingClientRect()
      move(e.clientX - b.left, e.clientY - b.top, true)
    }
    const down = (e: PointerEvent) => {
      last = null
      wipe(e)
    }
    const lift = () => (last = null)
    const auto = () => {
      paint()
      cancelAnimationFrame(run)
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish()
      const s = size()
      const w = box.clientWidth
      const h = box.clientHeight
      const rows = Math.ceil(h / (s * 0.95))
      const pts: [number, number][] = []
      for (let r = 0; r < rows; r++) {
        const y = rows === 1 ? h / 2 : s / 2 + (r * (h - s)) / (rows - 1)
        const a = r % 2 ? w - s / 2 : s / 2
        const b = r % 2 ? s / 2 : w - s / 2
        pts.push([a, y], [b, y])
      }
      const len = [0]
      for (let i = 1; i < pts.length; i++)
        len[i] = len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])
      const total = len[len.length - 1]
      const t0 = performance.now()
      let i = 1
      const tick = (t: number) => {
        const d = Math.max(0, Math.min(total, ((t - t0) / 6000) * total))
        while (i < pts.length - 1 && d > len[i]) {
          move(pts[i][0], pts[i][1], false)
          i++
        }
        const f = (d - len[i - 1]) / (len[i] - len[i - 1] || 1)
        move(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f, false)
        if (d < total) run = requestAnimationFrame(tick)
        else finish()
      }
      run = requestAnimationFrame(tick)
    }

    canvas.addEventListener("pointermove", wipe)
    canvas.addEventListener("pointerdown", down)
    const ends = ["pointerleave", "pointerup", "pointercancel"] as const
    ends.forEach((t) => canvas.addEventListener(t, lift))
    const ro = new ResizeObserver(() => {
      if (box.clientWidth !== width) {
        width = box.clientWidth
        paint()
      }
    })
    ro.observe(box)
    api.current = { auto, reset: paint }
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    before.onload = paint
    before.src = c.before

    return () => {
      cancelAnimationFrame(run)
      before.onload = null
      ro.disconnect()
      canvas.removeEventListener("pointermove", wipe)
      canvas.removeEventListener("pointerdown", down)
      ends.forEach((t) => canvas.removeEventListener(t, lift))
    }
  }, [c.before])

  return (
    <div className="d-wipe" id="work">
      <div className="d-win">
        <div ref={view} className={`d-view${done ? " done" : ""}`}>
          <img key={c.after} src={c.after} alt={`${c.name} 창문 청소 후`} fetchPriority="high" />
          <img className="d-sr" src={c.before} alt={`${c.name} 창문 청소 전`} />
          <canvas ref={glass} aria-hidden="true" />
          <div ref={bot} className="d-bot" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <defs>
                <linearGradient id="dbBody" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset="1" stopColor="#cfd4dc" />
                </linearGradient>
                <radialGradient id="dbDisc" cx=".38" cy=".3" r=".8">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset="1" stopColor="#d8dce3" />
                </radialGradient>
                <linearGradient id="dbGrip" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#8d95a3" />
                  <stop offset=".45" stopColor="#e4e7ec" />
                  <stop offset="1" stopColor="#7f8796" />
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="96" height="96" rx="17" fill="url(#dbBody)" stroke="#aab0bb" />
              <rect x="4.5" y="4.5" width="91" height="91" rx="15" fill="none" stroke="#fff" strokeWidth="1.5" />
              <circle cx="50" cy="52" r="38" fill="#9aa1ad" />
              <circle cx="50" cy="51" r="36" fill="url(#dbDisc)" />
              <circle cx="50" cy="51" r="29" fill="none" stroke="#c9ced6" strokeWidth=".8" />
              <rect x="41" y="13" width="18" height="76" rx="9" fill="url(#dbGrip)" />
              <rect x="46" y="38" width="8" height="42" rx="4" fill="#fff" opacity=".55" />
              <circle cx="50" cy="24" r="6" fill="#2b3242" />
              <circle cx="50" cy="24" r="2.6" fill="none" stroke="#fff" strokeWidth="1" />
              <path d="M50 19.6v3.6" stroke="#fff" strokeWidth="1" />
              <circle cx="15" cy="15" r="2.6" fill="#2f7cf6" />
            </svg>
          </div>
        </div>
        <span className="d-state">{state}</span>
        <span className="d-side d-side-before">청소 전</span>
        <span className="d-side d-side-after">청소 후</span>
        {cases.length > 1 && (
        <div className="d-ba-tabs" role="group" aria-label="작업 사례 선택">
          {cases.map((cs, i) => (
            <button key={cs.key} type="button" aria-pressed={i === idx} className={i === idx ? "on" : ""} onClick={() => setIdx(i)}>
              {cs.name.replace(/^(청계동|동탄역|광교) /, "").replace("롯데캐슬 ", "")}
            </button>
          ))}
        </div>
        )}
        <div className="d-wipe-actions">
          <button type="button" onClick={() => api.current.auto()}>로봇 자동 청소</button>
          <button type="button" onClick={() => api.current.reset()}>다시 보기</button>
        </div>
      </div>
      <p className="d-cap">
        <span><b>{c.name}</b> {c.desc}</span>
        <span>창을 문지르면 청소 후 모습이 보입니다. 실제 작업 사진입니다. 전후 위치를 맞추고, 유리에 비친 빛은 보정해 덜어 냈습니다.</span>
      </p>
    </div>
  )
}
