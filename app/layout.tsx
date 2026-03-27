import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL ?? "https://jp-equity-screener.vercel.app"
  ),
  title: "JP Equity Screener | 多因子スクリーニング・ダッシュボード",
  description:
    "EDINET有報ベースのFCF利回り・ROIC・成長の質を多因子スクリーニング。日本株の割安高品質銘柄をインタラクティブに可視化。",
  openGraph: {
    title: "JP Equity Screener",
    description:
      "EDINET有報ベースのFCF利回り・ROIC・成長の質を多因子スクリーニング。日本株の割安高品質銘柄をインタラクティブに可視化。",
    type: "website",
    siteName: "JP Equity Screener",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "JP Equity Screener | 多因子スクリーニング",
    description:
      "FCF利回り×ROIC×成長の質で日本株をスクリーニング。割安高品質銘柄を可視化。",
    creator: "@HR7_CMA",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${notoSansJP.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f8fafc]">{children}</body>
    </html>
  );
}
