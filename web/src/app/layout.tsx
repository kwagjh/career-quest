import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NavLinks } from "@/components/NavLinks";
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
  title: "Career Quest",
  description: "목표와 역량에 맞춘 퀘스트로 캐릭터를 키우는 자기계발 RPG",
};

// 루트 레이아웃: 모든 페이지를 감싸는 공통 껍데기(서버 컴포넌트).
// 페이지를 이동해도 헤더와 메뉴는 다시 그려지지 않고, {children} 자리만 바뀐다.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="border-b border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-4">
            <span className="text-lg font-bold">Career Quest</span>
            <NavLinks />
          </div>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
          {children}
        </main>
      </body>
    </html>
  );
}
