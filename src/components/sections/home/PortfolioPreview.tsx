"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { ImageAsset } from "@/types/content";

export interface PortfolioPreviewItem {
  id: string;
  discipline: string;
  disciplineEn: string;
  summary: string;
  teaser: ImageAsset;
  example: boolean;
}

/**
 * HOME-05 포트폴리오 미리보기 — 최신 게시물 목록이 아닌 "대표 시공 역량 인덱스".
 * 공종을 가리키면(호버·포커스) 우측 대형 이미지가 전환되고, 클릭하면 시공실적 페이지의 해당 장으로 이동한다.
 */
export function PortfolioPreview({ items, showExampleNote }: { items: PortfolioPreviewItem[]; showExampleNote: boolean }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      {/* 이미지 프레임 */}
      <div className="relative lg:order-2 lg:col-span-7">
        <div className="relative aspect-[4/3] overflow-hidden bg-primary-deep lg:sticky lg:top-28 lg:aspect-[6/5]">
          {items.map((it, i) => (
            <div
              key={it.id}
              className={`absolute inset-0 transition-opacity duration-500 ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
              aria-hidden={i !== active}
            >
              <Image
                src={it.teaser.src}
                alt={i === active ? it.teaser.alt : ""}
                fill
                sizes="(min-width: 1024px) 680px, 100vw"
                className={`object-cover transition-transform duration-[1800ms] ease-out ${i === active ? "scale-100" : "scale-[1.06]"}`}
                style={{ objectPosition: it.teaser.position }}
              />
            </div>
          ))}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-deep/85 via-primary-deep/30 to-transparent px-6 pb-6 pt-16 sm:pt-24 text-white md:px-8 md:pb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">{current.disciplineEn}</p>
            <p key={current.id} className="mt-3 hidden max-w-md animate-fade-in leading-relaxed text-white/85 sm:block">
              {current.summary}
            </p>
          </div>
          <span className="absolute left-6 top-6 font-semibold tabular-nums text-white md:left-8 md:top-8">
            <span className="text-4xl md:text-5xl">{String(active + 1).padStart(2, "0")}</span>
            <span className="ml-1 text-sm text-white/60">/ {String(items.length).padStart(2, "0")}</span>
          </span>
          {current.teaser.sourceType !== "real" && (
            <span className="absolute right-3 top-3 bg-primary-deep/55 px-1.5 py-0.5 text-[0.625rem] tracking-wide text-white/85 backdrop-blur-sm">
              AI 생성 예시
            </span>
          )}
        </div>
      </div>

      {/* 공종 인덱스 */}
      <ol className="border-b border-line lg:order-1 lg:col-span-5 lg:self-center">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <li key={it.id} className="border-t border-line">
              <Link
                href={`/projects#${it.id}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group relative grid grid-cols-[2.75rem_1fr_auto] items-center gap-x-3 py-5 md:py-6"
              >
                <span
                  className={`absolute inset-y-0 -left-px w-0.5 transition-colors duration-300 ${on ? "bg-accent" : "bg-transparent"}`}
                  aria-hidden
                />
                <span className={`pl-4 text-sm font-semibold tabular-nums transition-colors duration-300 ${on ? "text-accent" : "text-subtle"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span
                    className={`block text-lg font-bold transition-colors duration-300 md:text-xl ${on ? "text-ink" : "text-ink/55 group-hover:text-ink"}`}
                  >
                    {it.discipline}
                  </span>
                  {showExampleNote && it.example && <span className="mt-1 block text-xs text-notice">공종 예시</span>}
                </span>
                <Icon
                  name="arrowRight"
                  className={`size-5 transition-all duration-300 ${on ? "translate-x-0 text-primary opacity-100" : "text-subtle lg:-translate-x-2 lg:opacity-0 lg:group-hover:opacity-100"}`}
                />
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
