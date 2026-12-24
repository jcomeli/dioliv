"use client"

import { useEffect, useState } from "react"

const CITIES: Record<string, string> = {
  dongtan: "동탄",
  suwon: "수원",
  yongin: "용인",
  hwaseong: "화성",
  osan: "오산",
  pyeongtaek: "평택",
}

/** 광고 링크의 ?city= 값으로 제목의 도시 이름을 바꿉니다. 서비스 지역이 아니면 동탄. */
export function DioCity() {
  const [city, setCity] = useState("동탄")
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("city") ?? ""
    if (Object.hasOwn(CITIES, q)) setCity(CITIES[q])
  }, [])
  return <>{city}</>
}
