import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/ui/Icon";
import { SiteImage } from "@/components/ui/SiteImage";
import { customers } from "@/data/customers";
import { company } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "사업분야",
  description: `건설사·기업, 건물주·개인, 공장·산업시설. 건축물부터 대형 구조물까지 해체하는 ${company.name}의 철거 서비스.`,
  path: "/services",
});

/** PG-003 사업분야 (고객 유형 허브) — 고객 유형마다 다른 고민과 그에 맞춘 팀·장비 구성 */
export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="사업분야"
        title={"건축물부터 산업시설까지\n폭넓은 철거 시공 역량"}
        lead="공사 규모와 구조, 현장 여건에 적합한 철거 서비스를 제공합니다."
      />

      <section className="pb-20 md:pb-28">
        <div className="container-site">
          <h2 className="sr-only">고객 유형별 철거</h2>
          <ul className="grid gap-12 md:grid-cols-3 md:gap-6 lg:gap-8">
            {customers.map((c, i) => (
              <li key={c.slug} data-service={c.slug} data-reveal>
                <Link href={`/services/${c.slug}`} className="group block">
                  <SiteImage
                    image={c.hubImage}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    aspectClassName="aspect-[3/2]"
                    imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                  <div className="relative mt-6 border-t border-ink pt-6">
                    <span className="absolute left-0 top-[-1px] h-[3px] w-16 bg-primary transition-[width] duration-500 group-hover:w-full" aria-hidden />
                    <p className="label text-mid">
                      {String(i + 1).padStart(2, "0")} · {c.name}
                    </p>
                    <h3 className="mt-3 text-[1.375rem] font-bold leading-snug tracking-[-0.035em] md:text-[1.5rem]">{c.select.headline}</h3>
                    <p className="mt-3 text-[0.9375rem] leading-[1.75] text-muted">{c.select.team}</p>
                    <p className="mt-4 text-sm leading-[1.8] text-ink/80">{c.select.services.join(" · ")}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 border border-primary/40 bg-white px-5 py-3 text-primary text-[0.9375rem] font-semibold transition-colors duration-200 group-hover:border-primary group-hover:bg-tint">
                    {c.select.ctaLabel}
                    <Icon name="arrowRight" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-site pb-20 md:pb-28">
        <h2 className="text-heading-sm font-bold">철거 진행 절차</h2>
        <ol className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {["상담", "현장 조사", "견적 및 계약", "사전 준비", "철거 시공", "현장 정리"].map((step, index) => (
            <li key={step} className="border-t border-ink pt-4 text-lg font-bold">
              <span className="label mb-3 block text-mid">0{index + 1}</span>{step}
            </li>
          ))}
        </ol>
      </section>

      <CtaBand id="services-contact" />
    </>
  );
}
