import { SITE_NAME, SITE_URL } from "@/lib/site-config"
import { REGIONS, type Service } from "@/lib/services"
import { details } from "@/lib/service-details"

export const ogBase = {
  type: "website" as const,
  locale: "ko_KR",
  siteName: SITE_NAME,
  images: [{ url: "/images/cases/sk-after.jpg", width: 2000, height: 1268, alt: "DIO 창문청소 후 선명해진 아파트 거실 전망" }],
}

/** 경로 표시 데이터. 판매 중인 서비스에만 Service 항목을 넣습니다. */
export function serviceJsonLd(s: Service, ready: boolean) {
  const quote = s.status === "견적 상담"
  const url = `${SITE_URL}/services/${s.slug}`
  const crumbs = [["홈", SITE_URL], ["서비스", `${SITE_URL}/services`], [s.name, url]]
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
      ...(ready || quote ? [{ "@type": "Service", name: s.h1 ?? s.name, description: s.seoDesc, url, ...(quote ? { areaServed: REGIONS } : {}), provider: { "@id": `${SITE_URL}/#business` } }] : []),
      ...(s.faqLd ? [{ "@type": "FAQPage", mainEntity: details[s.slug].faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : []),
    ],
  }
}
