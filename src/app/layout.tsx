import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sans-kr",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://baby-mbti.vercel.app"),
  title: "아기 MBTI - 우리 아이 미래 성격 유형 테스트",
  description:
    "3분 만에 알아보는 우리 아이 미래 MBTI! 0~3세 아기의 기질을 바탕으로 미래 성격 유형을 재미로 알아보세요.",
  keywords: ["아기 MBTI", "영유아 성격", "아기 성격 테스트", "육아", "MBTI 테스트"],
  openGraph: {
    title: "아기 MBTI - 우리 아이 미래 성격 유형 테스트",
    description: "3분 만에 알아보는 우리 아이 미래 MBTI! 🍼",
    url: "https://baby-mbti.vercel.app",
    siteName: "아기 MBTI",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "아기 MBTI - 우리 아이 미래 성격 유형 테스트",
    description: "3분 만에 알아보는 우리 아이 미래 MBTI! 🍼",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        {/* Google AdSense - only loads if env var is set */}
        {process.env.NEXT_PUBLIC_ADSENSE_ID && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_ID}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
        {/* Kakao SDK */}
        <Script
          src="https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body
        className={`${notoSansKr.variable} font-sans bg-[var(--background)] text-[var(--foreground)] min-h-screen`}
        style={{ fontFamily: "var(--font-noto-sans-kr), sans-serif" }}
      >
        <div className="mx-auto max-w-lg min-h-screen">
          {children}
        </div>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
