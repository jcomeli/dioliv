"use client"

import { MessageCircle, ClipboardCheck, Sparkles } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const steps = [
  {
    icon: MessageCircle,
    number: "01",
    title: "카톡/전화로 예약",
    description: "아파트명과 창문 사진을 보내주시면 금액과 가능한 날짜를 안내해 드립니다.",
  },
  {
    icon: ClipboardCheck,
    number: "02",
    title: "예약한 날짜에 방문",
    description: "창문로봇과 전용 장비로 청소하고, 손이 필요한 부분은 직접 마무리합니다.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "함께 확인 · 마무리",
    description: "작업이 끝나면 청소 상태를 함께 확인하고 부족한 부분은 바로 보완합니다.",
  },
]

export function StepsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    const el = sectionRef.current
    if (el) observer.observe(el)
    return () => { if (el) observer.unobserve(el) }
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-24 sm:py-28 md:py-36 bg-[#07111f]">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-primary/12 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-10">
        <div className="text-center mb-14 md:mb-20">
          <span className="section-label">Process</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight text-balance">
            <span className="text-primary">{"예약부터 마무리까지"}</span>
            {" 이렇게 진행합니다"}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-10">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`relative rounded-[2rem] border border-white/10 bg-white/[0.045] p-8 text-center backdrop-blur-sm transition-all duration-700 hover:-translate-y-1 hover:border-primary/35 hover:bg-white/[0.07] ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 200}ms` }}
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-px bg-white/10" />
              )}
              <div className="relative inline-flex flex-col items-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-[1.4rem] bg-primary/15 mb-5 border border-primary/25 shadow-[0_15px_45px_-20px_rgba(37,99,235,0.8)]">
                  <step.icon className="h-9 w-9 text-primary" />
                </div>
                <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  {step.number}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-base text-white/75 leading-loose max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
