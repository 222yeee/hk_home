import { SiteImage } from "@/components/ui/SiteImage";
import type { PortfolioCase } from "@/types/content";
import { CaseConditions, CaseHeader, CaseMeta, CaseOutcome } from "./CaseParts";

/**
 * layout: "split" — 세로 이미지 중심의 비대칭 구성
 * 고정된 세로 이미지(좌) + 스크롤되는 이야기(우) → 근접 이미지 + 와이드 이미지로 규모감 전달
 */
export function CaseSplit({ c, index }: { c: PortfolioCase; index: number }) {
  const [detail, wide] = c.gallery;
  return (
    <article id={c.id} data-chapter={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-32 overflow-x-clip border-t border-line py-20 md:py-32">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-36">
              <SiteImage image={c.cover} sizes="(min-width: 1024px) 480px, 100vw" aspectClassName="aspect-[4/3] sm:aspect-[3/2] lg:aspect-[4/5]" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div id={`${c.id}-title`} data-reveal>
              <CaseHeader c={c} index={index} />
              <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-muted">{c.summary}</p>
            </div>

            <CaseConditions c={c} className="mt-14" />

            <div className="mt-14" data-reveal>
              <p className="eyebrow text-subtle">CHALLENGE</p>
              <p className="mt-4 text-lg font-semibold leading-relaxed md:text-xl">{c.challenge}</p>
            </div>

            <ol className="mt-14 space-y-0 border-b border-line" data-reveal>
              {c.steps.map((s) => (
                <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-line py-6">
                  <span className="text-2xl font-bold tabular-nums text-primary/25">{s.label}</span>
                  <div>
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted">{s.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            {detail && (
              <div className="mt-14 lg:-mr-24 xl:-mr-32" data-reveal>
                <SiteImage image={detail} sizes="(min-width: 1024px) 760px, 100vw" />
              </div>
            )}
          </div>
        </div>

        {wide && (
          <figure className="mt-16 md:mt-24" data-reveal>
            <div className="overflow-hidden" data-scroll-zoom>
              <SiteImage image={wide} sizes="(min-width: 1248px) 1200px, 100vw" aspectClassName="aspect-[4/3] sm:aspect-[21/9]" />
            </div>
          </figure>
        )}

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16" data-reveal>
          <CaseOutcome c={c} className="lg:col-span-6" />
          <CaseMeta c={c} className="lg:col-span-6 lg:pt-9" />
        </div>
      </div>
    </article>
  );
}
