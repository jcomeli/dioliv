"use client"

import { Check, ArrowRight, MessageCircle, ShoppingBag, Phone, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useRef, useState } from "react"

const KAKAO_CHANNEL = "https://pf.kakao.com/_lfCjn/chat"
const SMARTSTORE = "https://smartstore.naver.com/dioliv"
const PHONE_NUMBER = "tel:010-2643-1922"

const plans = [
  {
    name: "베이직",
    price: "80,000",
    unit: "원~",
    highlighted: false,
    badge: null,
    description: "거실 메인창(비대칭형)",
    duration: "60분",
    features: [
      "로봇 + 수작업 마감",
      "친환경 세정제 사용",
      "실내창 + 외부창 기본 포함",
    ],
  },
  {
    name: "스탠다드",
    price: "180,000",
    unit: "원~",
    highlighted: true,
    badge: "추천",
    description: "대칭형 거실창 1 + 방창 2",
    duration: "90분",
    features: [
      "로봇 + 수작업 마감",
      "친환경 세정제 사용",
      "실내창 + 외부창 기본 포함",
    ],
  },
  {
    name: "맞춤",
    price: "맞춤견적",
    unit: "",
    highlighted: false,
    badge: null,
    description: "거실 1 + 방 n / 특수구조",
    duration: "협의",
    features: [
      "스탠다드 전체 포함",
      "방 추가/특수구조 대응",
      "유리난간/창틀/레일 청소 포함 가능",
      "층수 제한 없음",
    ],
  },
]

export function PricingSection() {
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
    <section ref={sectionRef} id="pricing" className="py-24 sm:py-28 md:py-36 bg-secondary/55">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-10">
        <div className="text-center mb-14 md:mb-20">
          <span className="section-label">Pricing</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground leading-tight text-balance">
            {"맡기기 전에 "}
            <span className="text-primary">{"가격부터 확인하세요"}</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-base md:text-lg leading-loose max-w-xl mx-auto">
            {"자주 맡기시는 창 유형을 기준으로 시작 가격과 작업 범위를 정리했습니다."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7 items-start">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative rounded-[2rem] border p-7 lg:p-9 transition-all duration-700 ${
                plan.highlighted
                  ? "bg-[#0B1120] text-white border-[#0B1120] shadow-2xl shadow-foreground/15 md:scale-[1.03]"
                  : "premium-card hover:-translate-y-1 hover:shadow-[0_26px_70px_-34px_rgba(15,35,80,0.5)]"
              } ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center rounded-full bg-primary px-5 py-1 text-xs font-bold text-primary-foreground shadow-lg">
                  {plan.badge}
                </span>
              )}

              <p className={`text-sm font-semibold mb-1 ${plan.highlighted ? "text-white/60" : "text-muted-foreground"}`}>
                {plan.description}
              </p>
              <h3 className={`text-xl font-bold ${plan.highlighted ? "text-white" : "text-card-foreground"}`}>
                {plan.name}
              </h3>

              <div className="mt-4 flex items-baseline gap-1">
                <span className={`text-4xl font-extrabold ${plan.highlighted ? "text-white" : "text-foreground"}`}>
                  {plan.price}
                </span>
                {plan.unit && (
                  <span className={`text-base font-medium ${plan.highlighted ? "text-white/50" : "text-muted-foreground"}`}>
                    {plan.unit}
                  </span>
                )}
              </div>
              <p className={`text-xs mt-1.5 ${plan.highlighted ? "text-white/40" : "text-muted-foreground"}`}>
                {"소요시간 "}
                {plan.duration}
              </p>

              <div className={`my-6 h-px ${plan.highlighted ? "bg-white/10" : "bg-border"}`} />

              <ul className="flex flex-col gap-3.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className={`flex h-5 w-5 items-center justify-center rounded-full shrink-0 mt-0.5 ${
                      plan.highlighted ? "bg-primary" : "bg-primary/10"
                    }`}>
                      <Check className={`h-3 w-3 ${plan.highlighted ? "text-primary-foreground" : "text-primary"}`} />
                    </div>
                    <span className={`text-sm ${plan.highlighted ? "text-white/85" : "text-card-foreground"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                className={`mt-7 w-full rounded-full py-6 font-bold transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/30"
                    : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20"
                }`}
              >
                <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  {"카톡 견적 받기"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-7 rounded-2xl border border-border bg-card p-5 sm:p-6">
          <h3 className="text-base font-extrabold text-foreground">{"가격에 포함되는 범위"}</h3>
          <div className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
            <p>{"기본: 선택한 창의 실내창·외부창, 로봇청소와 수작업 마감"}</p>
            <p>{"옵션: 방충망·창틀 집 전체 10만원부터"}</p>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            {"표시 금액은 일반적인 구조의 시작 가격입니다. 창 크기·구조·개수·오염도에 따라 달라질 수 있으며 방문 전에 최종 금액을 안내합니다."}
          </p>
        </div>

        <div className="mt-12 rounded-2xl border-2 border-primary bg-primary/5 p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 shrink-0">
                <Users className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-extrabold text-foreground">
                  {"같은 단지에서 함께 신청하실 수 있습니다"}
                </h3>
                <p className="text-sm text-muted-foreground leading-loose mt-1">
                  {"참여 세대 수를 확인한 뒤 공동구매 가격을 안내해 드립니다."}
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 shrink-0 w-full md:w-auto">
              <Button
                asChild
                className="bg-[#FEE500] text-[#191919] hover:bg-[#FEE500]/90 rounded-full px-6 py-5 font-bold shadow-md"
              >
                <a href={KAKAO_CHANNEL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  {"카톡 문의"}
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full px-6 py-5 font-bold border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <a href={PHONE_NUMBER}>
                  <Phone className="mr-2 h-4 w-4" />
                  {"전화 문의"}
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 p-6 md:p-8 text-center">
          <p className="text-lg font-bold text-foreground mb-2">
            {"직접 청소해 보시려면 창문로봇을 대여하실 수 있습니다"}
          </p>
          <p className="text-sm text-muted-foreground leading-loose mb-4">
            {"대여 가능한 모델과 일정은 스마트스토어에서 확인해 주세요."}
          </p>
          <Button
            asChild
            variant="outline"
            className="rounded-full px-6 py-5 font-bold border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <a href={SMARTSTORE} target="_blank" rel="noopener noreferrer">
              <ShoppingBag className="mr-2 h-4 w-4" />
              {"스마트스토어 바로가기"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
