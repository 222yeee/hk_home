"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getContactChannels } from "../ContactActions";
import { Icon } from "../ui/Icon";

/**
 * 모바일 하단 고정 문의 바 — 문의 채널 3종(전화 / 카카오톡 / 견적문의)을 어느 섹션에서든 바로 쓸 수 있게 한다.
 * 연결 주소가 없는 채널(예: 카카오톡 채널 개설 전)은 표시하지 않는다. 견적문의 페이지에서는 숨긴다.
 */
export function MobileContactBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/contact")) return null;

  const channels = getContactChannels().filter((c) => c.href);
  const short: Record<string, string> = { phone: "전화 상담", kakao: "카카오톡", quote: "견적문의" };

  return (
    <>
      {/* 바에 가려지지 않도록 문서 끝에 같은 높이의 여백 */}
      <div className="h-[calc(3.75rem+env(safe-area-inset-bottom))] lg:hidden" aria-hidden />
      <nav
        aria-label="빠른 문의"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <ul className="flex h-[3.75rem]">
          {channels.map((c) => {
            const quote = c.key === "quote";
            const cls = `flex h-full items-center justify-center gap-2 text-[0.9375rem] font-semibold transition-colors duration-200 ${
              quote ? "bg-white text-primary hover:bg-tint active:bg-primary/15" : "text-ink hover:bg-tint active:bg-primary/15"
            }`;
            const inner = (
              <>
                <Icon name={c.icon} className={`size-[1.125rem] ${quote ? "text-current" : "text-mid"}`} />
                {short[c.key] ?? c.label}
              </>
            );
            return (
              <li key={c.key} className={`flex-1 ${quote ? "" : "border-r border-line"}`}>
                {c.href!.startsWith("/") ? (
                  <Link href={c.href!} className={cls}>
                    {inner}
                  </Link>
                ) : (
                  <a
                    href={c.href!}
                    className={cls}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {inner}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
