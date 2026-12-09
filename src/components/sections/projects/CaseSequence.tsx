"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { SiteImage } from "@/components/ui/SiteImage";
import type { PortfolioCase } from "@/types/content";
import { CaseConditions, CaseHeader, CaseMeta, CaseOutcome } from "./CaseParts";

/**
 * layout: "sequence" — 공정 단계 전환 뷰어
 * 하나의 대형 프레임에서 해체 전 → 해체 중 → 정리 완료를 전환하며 현장의 변화를 보여 준다.
 */
export function CaseSequence({ c, index }: { c: PortfolioCase; index: number }) {
  const stages = c.steps.filter((s) => s.image);
  const [active, setActive] = useState(0);
  const go = (d: number) => setActive((a) => (a + d + stages.length) % stages.length);
  const current = stages[active];

  return (
    <article id={c.id} data-chapter={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-32 bg-surface py-20 md:py-32">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16" data-reveal>
          <div id={`${c.id}-title`} className="lg:col-span-7">
            <CaseHeader c={c} index={index} />
          </div>
          <p className="leading-relaxed text-muted md:text-lg lg:col-span-5 lg:pb-2">{c.summary}</p>
        </div>

        {/* 단계 뷰어 */}
        <div className="mt-14 md:mt-20" role="group" aria-roledescription="공정 단계 뷰어" aria-label={`${c.discipline} 공정 단계`}>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden bg-primary-deep md:aspect-[16/9]">
              {stages.map((s, i) => (
                <div
                  key={s.title}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
                  aria-hidden={i !== active}
                >
                  {s.image && (
                    <SiteImage image={s.image} sizes="(min-width: 1248px) 1200px, 100vw" fill badgePosition="top-right" hideBadge={i !== active} />
                  )}
                </div>
              ))}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-deep/80 to-transparent p-5 pt-20 text-white md:p-8 md:pt-28">
                <p key={current.label} className="animate-fade-in text-3xl font-bold md:text-5xl">
                  {current.label}
                </p>
              </div>
            </div>
            <div className="absolute bottom-5 right-5 flex gap-2 md:bottom-8 md:right-8">
              <button
                type="button"
                onClick={() => go(-1)}
                className="grid size-11 place-items-center bg-white/90 text-primary transition-colors duration-200 hover:bg-white"
                aria-label="이전 단계"
              >
                <Icon name="arrowLeft" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="grid size-11 place-items-center bg-white/90 text-primary transition-colors duration-200 hover:bg-white"
                aria-label="다음 단계"
              >
                <Icon name="arrowRight" />
              </button>
            </div>
          </div>

          <ol className="grid border-b border-line md:grid-cols-3">
            {stages.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title} className="border-t border-line md:border-t-0">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className="group relative block w-full py-6 text-left md:pr-8"
                  >
                    <span className="absolute inset-x-0 top-0 hidden h-0.5 bg-line md:block" aria-hidden>
                      <span className={`block h-full bg-primary transition-[width] duration-500 ease-out ${on ? "w-full" : "w-0"}`} />
                    </span>
                    <span className={`text-xs font-semibold tracking-[0.18em] ${on ? "text-accent" : "text-subtle"}`}>
                      {String(i + 1).padStart(2, "0")} · {s.label}
                    </span>
                    <span className={`mt-2 block text-lg font-bold transition-colors duration-300 ${on ? "text-ink" : "text-ink/50 group-hover:text-ink"}`}>
                      {s.title}
                    </span>
                    <span className={`mt-2 block leading-relaxed transition-colors duration-300 ${on ? "text-muted" : "text-subtle"}`}>{s.description}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-16 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-16" data-reveal>
          <CaseConditions c={c} className="lg:col-span-6" />
          <div className="lg:col-span-6">
            <p className="eyebrow text-subtle">CHALLENGE</p>
            <p className="mt-4 text-lg font-semibold leading-relaxed">{c.challenge}</p>
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t-2 border-primary pt-10 lg:grid-cols-12 lg:gap-16" data-reveal>
          <CaseOutcome c={c} className="lg:col-span-6" />
          <CaseMeta c={c} className="lg:col-span-6 lg:pt-9" />
        </div>
      </div>
    </article>
  );
}
