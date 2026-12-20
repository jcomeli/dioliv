/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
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
