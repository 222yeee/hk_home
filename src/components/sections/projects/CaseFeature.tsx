import { SiteImage } from "@/components/ui/SiteImage";
import type { PortfolioCase } from "@/types/content";
import { CaseConditions, CaseHeader, CaseMeta, CaseOutcome } from "./CaseParts";

/**
 * layout: "feature" — 대표 기술 사례
 * 전면 이미지 위 제목 → 현장 조건·과제 → 엇갈린 3단계 공정 이미지 → 결과
 */
export function CaseFeature({ c, index }: { c: PortfolioCase; index: number }) {
  return (
    <article id={c.id} data-chapter={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-32">
      {/* 전면 이미지 + 제목 */}
      <div className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-primary-deep text-white md:h-[min(86svh,820px)]">
        <div className="absolute inset-0 -z-20" data-scroll-zoom>
          <SiteImage image={c.cover} sizes="100vw" fill badgePosition="top-right" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-deep via-primary-deep/55 to-primary-deep/10" />
        <div className="container-site grid gap-8 pb-12 pt-32 md:pb-16 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
          <div id={`${c.id}-title`}>
            <CaseHeader c={c} index={index} tone="light" />
          </div>
          <p className="max-w-lg leading-relaxed text-white/75 md:text-lg lg:pb-2">{c.summary}</p>
        </div>
      </div>

      <div className="container-site py-20 md:py-28">
        {/* 조건 + 과제 */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16" data-reveal>
          <CaseConditions c={c} className="lg:col-span-5" />
          <div className="lg:col-span-7 lg:pl-8">
            <p className="eyebrow text-subtle">CHALLENGE</p>
            <p className="mt-4 text-xl font-semibold leading-relaxed tracking-[-0.015em] text-ink md:text-2xl md:leading-[1.6]">{c.challenge}</p>
          </div>
        </div>

        {/* 공정 단계 — 엇갈린 세로 이미지 */}
        <ol className="mt-20 grid gap-12 md:mt-28 md:grid-cols-3 md:gap-8 lg:gap-12">
          {c.steps.map((s, i) => (
            <li key={s.title} data-reveal className={i === 1 ? "md:mt-20" : i === 2 ? "md:mt-40" : ""}>
              {s.image && (
                <SiteImage
                  image={s.image}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  aspectClassName="aspect-[4/3] md:aspect-[4/5]"
                  badgePosition="top-left"
                />
              )}
              <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-accent">{s.label}</p>
              <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.description}</p>
            </li>
          ))}
        </ol>

        {/* 결과 */}
        <div className="mt-20 grid gap-10 border-t-2 border-primary pt-10 md:mt-28 lg:grid-cols-12 lg:gap-16" data-reveal>
          <CaseOutcome c={c} className="lg:col-span-6" />
          <CaseMeta c={c} className="lg:col-span-6 lg:pt-9" />
        </div>
      </div>
    </article>
  );
}
