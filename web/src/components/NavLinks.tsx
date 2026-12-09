"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// 내비게이션 메뉴. 지금 보고 있는 페이지를 강조하려면 현재 URL이 필요하다.
// usePathname()은 React 훅이라 브라우저에서 동작해야 하므로 'use client'를 붙인다.
const LINKS = [
  { href: "/", label: "홈" },
  { href: "/onboarding", label: "시작하기" },
  { href: "/quests", label: "퀘스트" },
  { href: "/character", label: "캐릭터" },
];

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="주요 메뉴">
      <ul className="flex gap-2">
        {LINKS.map((link) => {
          const isActive = pathname === link.href;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "rounded-md bg-emerald-100 px-3 py-2 font-semibold text-emerald-800"
                    : "rounded-md px-3 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
