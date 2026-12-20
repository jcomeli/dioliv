import type { Metadata, Viewport } from "next"
import Script from "next/script"
import { Noto_Sans_KR, Noto_Serif_KR, Cormorant_Garamond } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import {
  SITE_URL,
  SITE_TITLE,
  SITE_DESCRIPTION,
  SITE_NAME,
} from "@/lib/site-config"
import "./globals.css"
import { JsonLd } from "@/components/json-ld"
import { ConversionTracking } from "@/components/conversion-tracking"

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
})

const notoSerifKR = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["300", "500", "700"],
  variable: "--font-serif",
  display: "swap",
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-latin",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/cases/sk-after.jpg",
        width: 2000,
        height: 1268,
        alt: "DIO 창문청소 후 선명해진 아파트 거실 전망",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  verification: {
    other: {
      "naver-site-verification": "83d6dfda949ed7cccc72013af78298486ca4e822",
    },
  },
  alternates: { canonical: SITE_URL },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#0d0e10',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className={`${notoSansKR.variable} ${notoSerifKR.variable} ${cormorant.variable} font-sans antialiased`}>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-H37BYR3TT4"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-H37BYR3TT4');
            `,
          }}
        />
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "vlnbd4v579");
            `,
          }}
        />
        <Script
          src="https://wcs.naver.net/wcslog.js"
          strategy="afterInteractive"
        />
        <Script
          id="naver-conversion-base"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              if (window.wcs) {
                window.wcs_add = window.wcs_add || {};
                window.wcs_add["wa"] = "s_5a33e543fb90";
                window.wcs.inflow("dioliv.com");
                window.wcs_do();
              }
            `,
          }}
        />
        <JsonLd />
        <ConversionTracking />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
