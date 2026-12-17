"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SiteImage } from "@/components/ui/SiteImage";
import type { CustomerType } from "@/types/content";

/**
 * HOME-03 BUSINESS AREAS(고객 유형 선택) — E안
 * 좌측: 제목·설명 + 선택된 고객 유형의 소개·공종·신뢰 요소·CTA
 * 우측: 이미지 카드 3개 (WAI-ARIA tabs, 방향키 이동). 선택된 카드는 현경 블루 면.
 */
export function CustomerSelector({ customers, defaultSlug }: { customers: CustomerType[]; defaultSlug?: string }) {
  const [selected, setSelected] = useState(() => Math.max(0, customers.findIndex((c) => c.slug === defaultSlug)));
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const current = customers[selected];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = customers.length - 1;
    const map: Record<string, number> = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowRight: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    setSelected(map[e.key]);
    tabRefs.current[map[e.key]]?.focus();
  };

  return (
    <section className="bg-surface py-20 md:py-28" aria-labelledby={`${baseId}-title`}>
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-10">
        <div className="lg:col-span-5">
          <p className="eyebrow text-mid">BUSINESS AREAS</p>
          <h2 id={`${baseId}-title`} className="mt-6 text-heading-sm font-bold md:text-heading">
            주요 사업 분야
          </h2>
        </div>

        {/* 우측 이미지 카드 3개 */}
        <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <div role="tablist" aria-label="고객 유형" aria-orientation="vertical" className="flex flex-col gap-3">
            {customers.map((c, i) => {
              const active = i === selected;
              return (
                <button
                  key={c.slug}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  data-service={c.slug}
                  id={`${baseId}-tab-${c.slug}`}
                  aria-selected={active}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelected(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`group grid grid-cols-[6.5rem_1fr] items-stretch text-left transition-colors duration-300 sm:grid-cols-[9rem_1fr] md:grid-cols-[10.5rem_1fr] ${
                    active ? "bg-primary text-white" : "bg-white text-ink hover:bg-tint"
                  }`}
                >
                  <SiteImage
                    image={c.image}
                    sizes="(min-width: 768px) 168px, 104px"
                    aspectClassName="aspect-[4/3]"
                    className="w-full min-w-0"
                    hideBadge
                    imgClassName={`transition-transform duration-700 ${active ? "scale-105" : "group-hover:scale-105"}`}
                  />
                  <span className="relative flex min-w-0 flex-col justify-center px-5 py-3 md:px-7">
                    <span className={`label ${active ? "text-white" : "text-mid"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className="mt-1 flex items-center justify-between gap-4">
                      <span className="text-lg font-bold tracking-[-0.03em] md:text-xl">{c.name}</span>
                      <Icon
                        name="arrowRight"
                        className={`hidden size-5 shrink-0 transition-transform duration-300 sm:block ${active ? "translate-x-1 text-white" : "text-subtle group-hover:translate-x-1"}`}
                      />
                    </span>
                    <span className={`mt-1 line-clamp-1 text-sm leading-snug max-sm:hidden ${active ? "text-white" : "text-muted"}`}>
                      {c.cardSummary}
                    </span>
                    <span
                      className={`absolute bottom-0 left-0 h-[2px] bg-primary transition-[width] duration-500 ${active ? "w-full" : "w-10 group-hover:w-full"}`}
                      aria-hidden
                    />
                  </span>
                </button>
              );
            })}
          </div>
          {customers.some((c) => c.image.sourceType !== "real") && (
            <p className="mt-3 text-xs text-subtle">카드 이미지는 AI 생성 예시 이미지입니다.</p>
          )}
        </div>

        {/* 선택에 따라 변경되는 콘텐츠 */}
        <div
          role="tabpanel"
          data-service={current.slug}
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${current.slug}`}
          className="lg:col-span-5 lg:row-start-2"
        >
          <div key={current.slug} className="animate-fade-in border-t border-primary pt-8">
            <p className="text-sm font-semibold text-mid">{current.name}</p>
            <h3 className="mt-3 text-[1.375rem] font-bold leading-snug tracking-[-0.03em] md:text-[1.5rem]">{current.select.headline}</h3>
            <p className="mt-3 leading-[1.75] text-muted">{current.select.team}</p>

            <p className="mt-6 text-sm font-semibold text-ink">이런 현장을 맡습니다</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-6 border-t border-line">
              {current.select.services.map((x) => (
                <li key={x} className="border-b border-line py-2.5 text-[0.9375rem] font-medium">
                  {x}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href={`/services/${current.slug}`} variant="primary" arrow>
                {current.select.ctaLabel}
              </ButtonLink>
              <ButtonLink href={`/contact?type=${current.slug}`} variant="text" arrow>
                견적문의
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
