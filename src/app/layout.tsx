import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Writers Room — AI 에이전트 협업 글쓰기",
  description:
    "기자, 카피라이터, PD, 편집자 — 4명의 AI 전문가가 당신의 글쓰기를 돕습니다",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <nav className="border-b border-white/10 px-6 py-4">
          <a href="/" className="text-lg font-bold tracking-tight">
            ✏️ AI Writers Room
          </a>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
