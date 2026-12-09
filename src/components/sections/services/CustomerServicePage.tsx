import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { getCustomer } from "@/data/customers";
import { projects } from "@/data/projects";
import { visibleOnly } from "@/lib/site-mode";
import type { CustomerSlug } from "@/types/content";
import Link from "next/link";

/**
 * 고객 유형별 상세 페이지 공통 템플릿 — PG-004 건설사·기업 / PG-005 건물주·개인 / PG-006 공장·산업시설
 * 섹션 구성은 src/data/customers.ts 데이터로 결정된다.
 */
export function CustomerServicePage({ slug }: { slug: CustomerSlug }) {
  const c = getCustomer(slug);
  if (!c) return null;
  const p = c.page;
  const quoteHref = `/contact?type=${c.slug}`;
  const related = visibleOnly(projects).filter((x) => x.customer === c.slug).slice(0, 3);

  return (
    <>
      {/* 01 소개 */}
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        image={c.image}
        actions={
          <ButtonLink href={quoteHref} variant="primary" arrow>
            {c.name} 견적문의
          </ButtonLink>
        }
      >
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-primary/10 pt-6 text-sm">
          <span className="font-semibold text-ink">{c.name} 고객이 중요하게 보는 것</span>
          {p.concerns.map((x) => (
            <span key={x} className="inline-flex items-center gap-1.5 text-muted">
              <Icon name="check" className="size-4 text-accent" />
              {x}
            </span>
          ))}
        </div>
      </PageHero>

      {/* 02 공사 유형 */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <SectionHeading eyebrow="SCOPE" title={p.scope.heading} />
          <ul className="mt-12 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-12">
            {p.scope.items.map((it, i) => (
              <li key={it.title} data-reveal className="border-t border-line pt-6">
                <p className="text-sm font-semibold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-xl font-bold">{it.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{it.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 03 전문성 */}
      <section className="bg-primary py-20 text-white md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div data-reveal>
            <SiteImage image={p.expertise.image} sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div data-reveal>
            <SectionHeading tone="light" eyebrow="EXPERTISE" title={p.expertise.heading} description={p.expertise.description} />
            <dl className="mt-10 border-b border-line-dark">
              {p.expertise.items.map((it) => (
                <div key={it.title} className="grid gap-1 border-t border-line-dark py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="font-bold">{it.title}</dt>
                  <dd className="leading-relaxed text-white/65">{it.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 고객별 추가 섹션 (견적 산정·인허가·안전 협의) */}
      {p.extra?.map((ex, idx) => (
        <section key={ex.id} id={ex.id} className={`py-20 md:py-28 ${idx % 2 === 1 ? "bg-surface" : ""}`}>
          <div className="container-site grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
            <div data-reveal>
              <SectionHeading eyebrow={ex.id.toUpperCase()} title={ex.heading} description={ex.description} />
            </div>
            <div data-reveal>
              <ol className="border-b border-line">
                {ex.items.map((it, i) => (
                  <li key={it.title} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-t border-line py-5">
                    <span className="pt-0.5 text-sm font-semibold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-bold">{it.title}</h3>
                      <p className="mt-1.5 leading-relaxed text-muted">{it.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              {ex.note && (
                <p className="mt-6 flex gap-3 text-sm leading-relaxed text-muted">
                  <Icon name="alert" className="mt-0.5 size-4 shrink-0 text-accent" />
                  {ex.note}
                </p>
              )}
            </div>
          </div>
        </section>
      ))}

      {/* 관련 실적 */}
      {related.length > 0 && (
        <section className="border-t border-line py-20 md:py-28">
          <div className="container-site">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading eyebrow="PROJECTS" title="관련 시공 분야" description="공종 이해를 돕기 위한 예시를 포함합니다. 실제 사례는 확인 후 공개합니다." />
              <Link href="/projects" className="group inline-flex shrink-0 items-center gap-2 font-semibold text-primary">
                시공실적 전체 보기
                <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.id} data-reveal>
                  <SiteImage image={r.images.after} sizes="(min-width: 1024px) 380px, 50vw" />
                  <p className="mt-4 text-sm font-semibold text-accent">{r.workType}</p>
                  <h3 className="mt-1.5 text-lg font-bold">{r.title}</h3>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 절차·서류 + FAQ */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-site grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <SectionHeading eyebrow="PROCEDURE" title={p.procedure.heading} description={p.procedure.description} />
            <ol className="mt-10 space-y-4">
              {p.procedure.items.map((it, i) => (
                <li key={it} className="flex items-start gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold tabular-nums text-white">
                    {i + 1}
                  </span>
                  <span className="pt-1 leading-relaxed">{it}</span>
                </li>
              ))}
            </ol>
          </div>
          <div data-reveal>
            <SectionHeading eyebrow="FAQ" title="자주 묻는 질문" />
            <div className="mt-8">
              <FaqList items={p.faq} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand id={`${c.slug}-contact`} title={p.ctaTitle} quoteHref={quoteHref} />
    </>
  );
}
