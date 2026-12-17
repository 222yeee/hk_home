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

import { SiteImage } from "@/components/ui/SiteImage";
import { Scope, Process, Resources } from "./ServiceDetails";
import { Comparison, SiteReview } from "./SiteReview";
export function CustomerServicePage({ slug }: { slug: CustomerSlug }) {
  const c = getCustomer(slug);
  if (!c) return null;
  const p = c.page;
  const quoteHref = `/contact?type=${c.slug}`;
  const related = visibleOnly(portfolio).filter((x) => x.customers.includes(c.slug));
  const extraLabel: Record<string, string> = { cost: "투명한 견적" };

  return (
    <div data-service={slug} className="service-detail">
      <PageHero
        eyebrow={`사업분야 · ${c.name}`}
        title={p.title}
        lead={p.lead}
        image={p.heroImage}
        actions={
          <>
            <ButtonLink href={quoteHref} variant="primary" arrow>
            {p.ctaLabel}
            </ButtonLink>
            <Link className="font-semibold text-primary underline underline-offset-4" href={slug === "property" ? "#process" : "#review"}>
              {slug === "property" ? "철거 진행 절차" : slug === "business" ? "고난도 철거 대응" : "산업시설 현장 검토"}
            </Link>
          </>
        }
      />

      <Scope customer={c} />
      {slug === "property" ? (isPreviewMode && <Comparison />) : <SiteReview industrial={slug === "industrial"} />}
      {slug === "industrial" && <Resources slug={slug} />}
      <Process slug={slug} />
      {slug === "business" && <Resources slug={slug} />}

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

      {slug === "property" && (
        <section className="container-site grid gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <SectionHeading eyebrow="견적서 예시" title="견적에서 확인할 항목" />
            <dl className="mt-8 border-t border-ink">
              {[["철거 시공비", "철거할 구간과 남길 부분"], ["장비 투입비", "장비 종류와 사용 기간"], ["운반·처리비", "폐기물 예상량과 반출 횟수"], ["행정 절차 비용", "필요한 경우에만 안내"], ["현장 정리", "인계 시 마감 범위"]].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 border-b border-line py-4">
                  <dt className="font-bold">{label}</dt>
                  <dd className="text-right text-muted">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="bg-primary-ink p-8 text-white md:p-12">
            <p className="eyebrow text-sky">행정 절차 지원</p>
            <h2 className="mt-5 text-heading-sm font-bold">신고와 허가 준비도 함께합니다</h2>
            <p className="mt-5 leading-7 text-white/80">건물 규모와 철거 범위를 확인해 필요한 절차를 안내합니다. 해체계획서 작성이 필요한 경우 전문가를 연결하고 신청 업무를 지원합니다.</p>
            <p className="mt-6 border-t border-white/25 pt-5">상담 전 건물 주소와 철거할 부분을 확인해 주세요.</p>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section id="related" className="container-site pb-16 pt-12 md:pb-24">
          <SectionHeading eyebrow={c.name} title={related.some(r => !r.verified) ? "관련 공종 예시" : "관련 시공사례"} />
          <ul className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {related.slice(0, 3).map(r => (
              <li key={r.id}>
                <Link href={`/projects#${r.id}`} className="group block">
                  <SiteImage image={r.teaser ?? r.cover} sizes="(min-width:768px) 33vw,100vw" aspectClassName="aspect-[3/2]" imgClassName="transition-transform duration-500 group-hover:scale-105" />
                  <span className="mt-4 flex items-center justify-between gap-3 text-lg font-bold">{r.discipline}<Icon name="arrowRight" className="size-5" /></span>
                  {!r.verified && <span className="mt-2 block text-sm text-muted">공종 설명용 이미지 · 실제 시공 사례 아님</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="bg-surface py-20 md:py-24" aria-labelledby={`${c.slug}-qa-title`}>
        <div className="container-site">
          <p className="eyebrow text-mid">맡기기 전에</p>
          <h2 id={`${c.slug}-qa-title`} className="mt-6 text-heading-sm font-bold md:text-[2.25rem]">
            자주 묻는 질문
          </h2>
          <div className="mt-10 divide-y divide-line border-y border-primary/40">
            {p.faq.map((f, i) => (
              <details key={f.question} name={slug + "-faq"} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-3 py-5 font-bold tracking-[-0.02em] transition-colors hover:text-primary group-open:text-primary md:gap-5 md:py-6 md:text-lg [&::-webkit-details-marker]:hidden">
                  <span className="label w-7 shrink-0 text-mid">Q{i + 1}</span>
                  {f.question}
                  <span aria-hidden="true" className="relative ml-auto size-5 shrink-0 text-primary">
                    <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-current" />
                    <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-current transition-transform group-open:scale-y-0 motion-reduce:transition-none" />
                  </span>
                </summary>
                <p className="max-w-4xl pb-6 pl-10 leading-[1.8] text-muted md:pl-12">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand id={`${c.slug}-contact`} title={p.ctaTitle} description={p.ctaDescription} quoteHref={quoteHref} />
    </div>
  );
}
