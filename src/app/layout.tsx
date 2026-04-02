import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Designship 2026 — Connect the Dots, Create the Constellation",
  description:
    "日本最大級のデザインカンファレンス Designship 2026。2026.11.14-15 Shibuya, Tokyo。個々の点が結びつき、まだ誰も見たことのない星座を描き出す。",
  openGraph: {
    title: "Designship 2026",
    description: "Connect the Dots, Create the Constellation",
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
        {children}
      </body>
    </html>
  );
}
