import { SiteImage } from "@/components/ui/SiteImage";
import type { PortfolioCase } from "@/types/content";
import { CaseHeader, CaseMeta, CaseOutcome } from "./CaseParts";

/**
 * layout: "technical" — 어두운 배경의 기술 사양서형 구성
 * 대형 이미지 → 조건 사양 그리드 → 연결선이 있는 공정 흐름 + 절단면 근접 이미지
 */
export function CaseTechnical({ c, index }: { c: PortfolioCase; index: number }) {
  const [detail] = c.gallery;
  return (
    <article
      id={c.id}
      data-chapter={c.id}
      aria-labelledby={`${c.id}-title`}
      className="scroll-mt-32 bg-primary-deep py-20 text-white md:py-32"
    >
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16" data-reveal>
          <div id={`${c.id}-title`} className="lg:col-span-7">
            <CaseHeader c={c} index={index} tone="light" />
          </div>
          <p className="leading-relaxed text-white/70 md:text-lg lg:col-span-5 lg:pb-2">{c.summary}</p>
        </div>

        <div className="mt-14 overflow-hidden md:mt-20" data-scroll-zoom>
          <SiteImage image={c.cover} sizes="(min-width: 1248px) 1200px, 100vw" aspectClassName="aspect-[4/3] md:aspect-[16/9]" />
        </div>

        {/* 사양 그리드 */}
        <dl className="grid border-b border-line-dark sm:grid-cols-3" data-reveal>
          {c.conditions.map((x, i) => (
            <div key={x.title} className={`border-t border-line-dark py-6 sm:py-8 ${i > 0 ? "sm:border-l sm:pl-8" : ""} ${i < 2 ? "sm:pr-8" : ""}`}>
              <dt className="text-xs font-semibold tracking-[0.18em] text-white/45">
                {String(i + 1).padStart(2, "0")} · {x.title}
              </dt>
              <dd className="mt-3 text-lg font-semibold leading-snug">{x.description}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow text-white/50">CHALLENGE</p>
            <p className="mt-4 text-lg leading-relaxed text-white/80 md:text-xl">{c.challenge}</p>

            {/* 공정 흐름 */}
            <ol className="relative mt-12 space-y-10 before:absolute before:bottom-2 before:left-[0.4375rem] before:top-2 before:w-px before:bg-white/15">
              {c.steps.map((s) => (
                <li key={s.title} className="relative grid grid-cols-[1rem_1fr] gap-x-6">
                  <span className="mt-1.5 size-3.5 rounded-full border-2 border-accent bg-primary-deep" aria-hidden />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-white/45">{s.label}</p>
                    <h3 className="mt-1.5 text-lg font-bold">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-white/65">{s.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {detail && (
            <figure className="lg:col-span-5" data-reveal>
              <SiteImage image={detail} sizes="(min-width: 1024px) 440px, 100vw" aspectClassName="aspect-[4/3] lg:aspect-square" />
              <figcaption className="mt-4 text-sm leading-relaxed text-white/55">
                타격 없이 절단한 단면 — 블록 단위로 나눠 반출하므로 주변 바닥과 설비를 보존할 수 있습니다.
              </figcaption>
            </figure>
          )}
        </div>

        <div className="mt-16 grid gap-10 border-t border-line-dark pt-10 md:mt-24 lg:grid-cols-12 lg:gap-16" data-reveal>
          <CaseOutcome c={c} tone="light" className="lg:col-span-6" />
          <CaseMeta c={c} tone="light" className="lg:col-span-6 lg:pt-9" />
        </div>
      </div>
    </article>
  );
}
