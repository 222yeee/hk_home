import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getCustomer } from "@/data/customers";
import { portfolio } from "@/data/portfolio";
import { isPreviewMode, visibleOnly } from "@/lib/site-mode";
import type { CustomerSlug } from "@/types/content";

/**
 * 고객 유형별 상세 페이지 공통 템플릿 — PG-004 건설사·기업 / PG-005 건물주·개인 / PG-006 공장·산업시설
 * 구성(2026-12 재정립): 고객의 고민(제목) → 이런 현장을 맡습니다(+관련 사례) → (건물주) 견적 항목 → 맡기기 전에 묻는 질문 → 문의
 * 철거 절차 안내는 하지 않는다. 고객의 질문에 현경건설의 대응으로 답한다.
 */
export function CustomerServicePage({ slug }: { slug: CustomerSlug }) {
  const c = getCustomer(slug);
  if (!c) return null;
  const p = c.page;
  const quoteHref = `/contact?type=${c.slug}`;
  const related = visibleOnly(portfolio).filter((x) => x.customers.includes(c.slug));
  const extraLabel: Record<string, string> = { cost: "투명한 견적" };

  return (
    <>
      <PageHero
        eyebrow={`철거서비스 · ${c.name}`}
        title={p.title}
        lead={p.lead}
        image={p.heroImage}
        actions={
          <ButtonLink href={quoteHref} variant="accent" arrow>
            {c.name} 견적문의
          </ButtonLink>
        }
      />

      {/* 공사 유형 + 관련 사례 */}
      <section className="pb-20 pt-6 md:pb-24 md:pt-10">
        <div className="container-site">
          <SectionHeading eyebrow={c.name} title={p.scope.heading} />
          <ul className="mt-10 grid gap-x-12 md:grid-cols-3">
            {p.scope.items.map((it, i) => (
              <li key={it.title} data-reveal className="border-t border-ink py-6">
                <p className="label text-mid">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-xl font-bold tracking-[-0.03em]">{it.title}</h3>
                <p className="mt-2 leading-[1.7] text-muted">{it.description}</p>
              </li>
            ))}
          </ul>
          {related.length > 0 && (
            <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6 md:flex-row md:items-baseline md:gap-8">
              <p className="shrink-0 text-sm font-semibold text-muted">
                관련 사례{related.some((r) => !r.verified) && isPreviewMode ? " (공종 예시)" : ""}
              </p>
              <ul className="flex flex-wrap gap-x-8 gap-y-2">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link href={`/projects#${r.id}`} className="group inline-flex items-center gap-1.5 font-semibold hover:text-primary">
                      {r.discipline}
                      <Icon name="arrowRight" className="size-4 text-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* 고객별 결정 정보 (견적 산정·인허가·안전 협의) */}
      {p.extra?.map((ex, idx) => (
        <section key={ex.id} id={ex.id} className={`py-20 md:py-24 ${idx % 2 === 0 ? "bg-surface" : ""}`}>
          <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4" data-reveal>
              <SectionHeading eyebrow={extraLabel[ex.id] ?? ex.heading} title={ex.heading} description={ex.description} />
            </div>
            <div className="lg:col-span-8" data-reveal>
              <dl className="border-t border-ink">
                {ex.items.map((it) => (
                  <div key={it.title} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="font-bold">{it.title}</dt>
                    <dd className="leading-[1.7] text-muted">{it.description}</dd>
                  </div>
                ))}
              </dl>
              {ex.note && (
                <p className="mt-5 flex gap-2.5 text-sm leading-relaxed text-primary">
                  <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
                  {ex.note}
                </p>
              )}
            </div>
          </div>
        </section>
      ))}

      {/* 맡기기 전에 묻는 질문 — 펼쳐진 Q&A */}
      <section className={`py-20 md:py-24 ${(p.extra?.length ?? 0) % 2 === 0 ? "bg-surface" : ""}`} aria-labelledby={`${c.slug}-qa-title`}>
        <div className="container-site">
          <p className="eyebrow text-mid">맡기기 전에</p>
          <h2 id={`${c.slug}-qa-title`} className="mt-6 text-heading-sm font-bold md:text-[2.25rem]">
            {c.name} 고객이 가장 먼저 묻는 것
          </h2>
          <dl className="mt-10 grid gap-x-12 md:grid-cols-2">
            {p.faq.map((f, i) => (
              <div key={f.question} data-reveal className="border-t border-ink py-6">
                <dt className="flex items-baseline gap-3 text-lg font-bold tracking-[-0.02em]">
                  <span className="label text-mid">Q{i + 1}</span>
                  {f.question}
                </dt>
                <dd className="mt-2.5 pl-8 leading-[1.75] text-muted">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand id={`${c.slug}-contact`} title={p.ctaTitle} quoteHref={quoteHref} />
    </>
  );
}
