import { SiteImage } from "@/components/ui/SiteImage";
import type { PortfolioCase } from "@/types/content";
import { CaseConditions, CaseHeader, CaseMeta, CaseOutcome } from "./CaseParts";

/**
 * layout: "feature" — 대표 기술 사례
 * 전면 이미지 위 제목 → 현장 조건 → 엇갈린 3단계 공정 이미지 → 결과
 */
export function CaseFeature({ c, index }: { c: PortfolioCase; index: number }) {
  return (
    <article id={c.id} data-chapter={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-32">
      {/* 전면 이미지 + 제목 */}
      <div className="relative isolate flex min-h-[420px] items-end overflow-hidden bg-primary-deep text-white md:h-[min(60svh,560px)]">
        <div className="absolute inset-0 -z-20" data-scroll-zoom>
          <SiteImage image={c.cover} sizes="100vw" fill badgePosition="top-right" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-ink via-primary-ink/55 to-primary-ink/10" />
        <div className="container-site grid gap-8 pb-12 pt-32 md:pb-16 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
          <div id={`${c.id}-title`}>
            <CaseHeader c={c} index={index} tone="light" />
          </div>
          <p className="max-w-lg leading-relaxed text-white/75 md:text-lg lg:pb-2">{c.summary}</p>
        </div>
      </div>

      <div className="container-site py-20 md:py-28">
        {/* 현장 조건 */}
        <div data-reveal>
          <CaseConditions c={c} className="max-w-3xl" />
        </div>

        {/* 공정 단계 — 엇갈린 세로 이미지 */}
        <ol className="mt-14 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8 lg:gap-12">
          {c.steps.map((s) => (
            <li key={s.title} data-reveal>
              {s.image && (
                <SiteImage
                  image={s.image}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  aspectClassName="aspect-[4/3]"
                  badgePosition="top-left"
                />
              )}
              <p className="mt-6 label text-accent-ink">{s.label}</p>
              <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.description}</p>
            </li>
          ))}
        </ol>

        {/* 결과 */}
        <div className="mt-14 grid gap-10 border-t border-ink pt-10 md:mt-20 lg:grid-cols-12 lg:gap-16" data-reveal>
          <CaseOutcome c={c} className="lg:col-span-6" />
          <CaseMeta c={c} className="lg:col-span-6 lg:pt-9" />
        </div>
      </div>
    </article>
  );
}
