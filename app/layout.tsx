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
  title: "JP Equity Screener | 多因子スクリーニング・ダッシュボード",
  description:
    "EDINET有報ベースのFCF利回り・ROIC・成長の質を多因子スクリーニング。日本株の割安高品質銘柄をインタラクティブに可視化。",
  openGraph: {
    title: "JP Equity Screener",
    description: "多因子スクリーニング・ダッシュボード",
    type: "website",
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
