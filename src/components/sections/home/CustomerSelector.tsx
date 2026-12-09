"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SiteImage } from "@/components/ui/SiteImage";
import type { CustomerType } from "@/types/content";

/**
 * HOME-03 고객 유형 선택 — E안
 * 좌측: 제목·설명 + 선택된 고객 유형의 소개·공종·신뢰 요소·CTA
 * 우측: 이미지 카드 3개 (WAI-ARIA tabs, 방향키 이동)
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
      <div className="container-site grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10">
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="eyebrow mb-4 text-accent">FIND YOUR SOLUTION</p>
          <h2 id={`${baseId}-title`} className="text-heading-sm font-bold md:text-[2.5rem] md:leading-[1.25]">
            어떤 철거를
            <br />
            계획하고 계신가요?
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted">
            현경건설은 현장의 규모와 용도에 맞춘 철거 서비스를 제공합니다. 고객 유형을 선택해 보세요.
          </p>
        </div>

        {/* 우측 이미지 카드 3개 */}
        <div
          role="tablist"
          aria-label="고객 유형"
          aria-orientation="vertical"
          className="flex flex-col gap-3 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
        >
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
                id={`${baseId}-tab-${c.slug}`}
                aria-selected={active}
                aria-controls={`${baseId}-panel`}
                tabIndex={active ? 0 : -1}
                onClick={() => setSelected(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`group relative flex items-stretch gap-4 p-2.5 text-left transition-colors duration-300 md:gap-6 md:p-3 ${
                  active ? "bg-primary text-white" : "bg-white text-ink hover:bg-white/60"
                }`}
              >
                <span
                  className={`absolute inset-y-0 left-0 w-1 transition-colors duration-300 ${active ? "bg-accent" : "bg-transparent"}`}
                  aria-hidden
                />
                <span className="w-28 shrink-0 sm:w-36 md:w-44">
                  <SiteImage
                    image={c.image}
                    sizes="(min-width: 768px) 176px, 144px"
                    hideBadge
                    imgClassName={`transition-transform duration-500 ${active ? "scale-105" : "group-hover:scale-105"}`}
                  />
                </span>
                <span className="flex min-w-0 flex-1 flex-col justify-center py-1">
                  <span className="text-lg font-bold md:text-xl">{c.name}</span>
                  <span className={`mt-1.5 line-clamp-2 text-sm leading-snug ${active ? "text-white/70" : "text-muted"}`}>
                    {c.cardSummary}
                  </span>
                </span>
                <span className="hidden items-center pr-3 sm:flex">
                  <Icon
                    name="arrowRight"
                    className={`size-5 transition-transform duration-300 ${active ? "translate-x-1 text-white" : "text-subtle group-hover:translate-x-1"}`}
                  />
                </span>
              </button>
            );
          })}
          <p className="mt-1 text-xs text-subtle">카드 이미지는 예시 이미지입니다.</p>
        </div>

        {/* 선택에 따라 변경되는 콘텐츠 */}
        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${current.slug}`}
          className="lg:col-start-1 lg:row-start-2"
        >
          <div key={current.slug} className="animate-fade-in border-t border-primary/15 pt-8">
            <p className="text-sm font-semibold text-accent">{current.name} 맞춤 안내</p>
            <h3 className="mt-3 text-xl font-bold leading-snug md:text-2xl">{current.select.headline}</h3>
            <p className="mt-4 leading-relaxed text-muted">{current.select.description}</p>

            <div className="mt-7">
              <p className="sr-only">주요 공종</p>
              <ul className="flex flex-wrap gap-x-2 gap-y-2">
                {current.select.services.map((s) => (
                  <li key={s} className="border border-primary/15 bg-white px-3 py-1.5 text-sm font-medium text-ink">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <ul className="mt-7 space-y-2.5">
              {current.select.trustPoints.map((t) => (
                <li key={t} className="flex items-start gap-3 text-[0.9375rem]">
                  <Icon name="check" className="mt-0.5 size-5 shrink-0 text-accent" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href={`/services/${current.slug}`} variant="primary" arrow>
                {current.select.ctaLabel}
              </ButtonLink>
              <Link
                href={`/contact?type=${current.slug}`}
                className="text-[0.9375rem] font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
              >
                이 유형으로 견적문의
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
