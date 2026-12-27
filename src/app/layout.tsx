import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { siteUrl } from "@/lib/asset";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const siteDescription =
  "맹한수의 포트폴리오. AWS와 Docker로 안정적이고 비용 효율적인 인프라를 구성하는 클라우드 엔지니어입니다.";

export const metadata: Metadata = {
  // 정적 이미지 경로에는 Next.js가 basePath(/portfolio_m)를 자동으로 붙이므로
  // 기준 주소는 도메인까지만 둔다. (경로까지 넣으면 /portfolio_m/portfolio_m/ 으로 중복됨)
  metadataBase: new URL(new URL(siteUrl).origin),
  title: {
    default: "맹한수 — AWS Cloud Engineer",
    template: "%s — 맹한수",
  },
  description: siteDescription,
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    type: "website",
    url: `${siteUrl}/`,
    siteName: "맹한수",
    title: "맹한수 — AWS Cloud Engineer",
    description: siteDescription,
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: "맹한수 — AWS Cloud Engineer",
    description: siteDescription,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ko" data-scroll-behavior="smooth" className={`${manrope.variable} ${geistMono.variable} ${instrumentSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}

