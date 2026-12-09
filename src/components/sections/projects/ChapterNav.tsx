"use client";

import { useEffect, useState } from "react";

/**
 * 포트폴리오 장(chapter) 내비게이션 — 스크롤 위치에 따라 현재 장을 표시한다.
 * 데스크톱: 전체 장 목록 / 모바일: 현재 장 + 진행 막대 (가로 스크롤 없음)
 */
export function ChapterNav({ chapters }: { chapters: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [chapters]);

  const idx = chapters.findIndex((c) => c.id === active);
  const current = idx >= 0 ? chapters[idx] : null;

  return (
    <nav aria-label="시공 유형 바로가기" className="sticky top-[4.5rem] z-40 border-b border-line bg-white/92 backdrop-blur-md">
      <div className="container-site">
        {/* 데스크톱 */}
        <ol className="hidden h-14 items-stretch lg:flex">
          {chapters.map((c, i) => {
            const on = c.id === active;
            return (
              <li key={c.id} className="flex-1">
                <a
                  href={`#${c.id}`}
                  aria-current={on ? "true" : undefined}
                  className={`relative flex h-full items-center gap-2.5 text-sm transition-colors duration-200 ${on ? "font-semibold text-ink" : "text-subtle hover:text-ink"}`}
                >
                  <span className={`tabular-nums ${on ? "text-accent" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="truncate">{c.label}</span>
                  <span className={`absolute inset-x-0 bottom-0 h-0.5 transition-colors duration-300 ${on ? "bg-primary" : "bg-transparent"}`} aria-hidden />
                </a>
              </li>
            );
          })}
        </ol>
        {/* 모바일 */}
        <div className="flex h-12 items-center justify-between gap-4 text-sm lg:hidden">
          <a href={current ? `#${current.id}` : `#${chapters[0]?.id}`} className="min-w-0 truncate font-semibold">
            <span className="mr-2 tabular-nums text-accent">
              {String(Math.max(idx, 0) + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
            </span>
            {(current ?? chapters[0])?.label}
          </a>
          <span className="flex shrink-0 gap-1" aria-hidden>
            {chapters.map((c, i) => (
              <span key={c.id} className={`h-0.5 w-4 transition-colors duration-300 ${i <= idx ? "bg-primary" : "bg-line"}`} />
            ))}
          </span>
        </div>
      </div>
    </nav>
  );
}
