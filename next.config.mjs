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
    ]
  },
}

export default nextConfig
