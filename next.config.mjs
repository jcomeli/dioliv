/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // 실제 작업 사진의 원본 화질을 그대로 보여주기 위해 자동 압축을 사용하지 않습니다.
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "dioliv.com" }],
        destination: "https://www.dioliv.com/:path*",
        permanent: true,
      },
      // 2026-12-31: 주제가 겹치는 옛 서비스 주소를 새 페이지로 넘깁니다.
      { source: "/services/commercial-cleaning", destination: "/services/shop-glass", statusCode: 301 },
      { source: "/services/screen-replacement", destination: "/services/screen-door", statusCode: 301 },
    ]
  },
}

export default nextConfig
