import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Designship 2026 — なぜあなたは、デザインをするのですか？",
  description:
    "日本最大級のデザインカンファレンス Designship 2026。2026.11.14-15 渋谷、東京。デザイナーひとりひとりの物語に沿って、デザイン同士を接続する。",
  openGraph: {
    title: "Designship 2026",
    description: "なぜあなたは、デザインをするのですか？ — 日本最大級のデザインカンファレンス",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="antialiased">
      <body className="min-h-screen grain">
        <div className="grid-lines" aria-hidden="true" />
        <div className="starfield-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
