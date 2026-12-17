import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/ui/Icon";
import { SiteImage } from "@/components/ui/SiteImage";
import { customers } from "@/data/customers";
import { company } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "철거서비스",
  description: `건설사·기업, 건물주·개인, 공장·산업시설. 고객과 현장에 맞춰 시공팀과 장비를 꾸리는 ${company.name}의 철거 서비스.`,
  path: "/services",
});

/** PG-003 철거서비스 (고객 유형 허브) — 고객 유형마다 다른 고민과 그에 맞춘 팀·장비 구성 */
export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="철거서비스"
        title={"현장이 다르면\n시공팀도 다르게 꾸립니다"}
        lead="같은 철거라도 고객과 현장이 다르면 필요한 인력과 장비, 일하는 방식이 달라집니다."
      />

      <section className="pb-20 md:pb-28">
        <div className="container-site">
          <h2 className="sr-only">고객 유형별 철거</h2>
          <ul className="grid gap-12 md:grid-cols-3 md:gap-6 lg:gap-8">
            {customers.map((c, i) => (
              <li key={c.slug} data-reveal>
                <Link href={`/services/${c.slug}`} className="group block">
                  <SiteImage
                    image={c.hubImage}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    aspectClassName="aspect-[3/2]"
                    imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                  <div className="relative mt-6 border-t border-ink pt-6">
                    <span className="absolute left-0 top-[-1px] h-[2px] w-0 bg-accent transition-[width] duration-500 group-hover:w-full" aria-hidden />
                    <p className="label text-mid">
                      {String(i + 1).padStart(2, "0")} · {c.name}
                    </p>
                    <h3 className="mt-3 text-[1.375rem] font-bold leading-snug tracking-[-0.035em] md:text-[1.5rem]">{c.select.headline}</h3>
                    <p className="mt-3 text-[0.9375rem] leading-[1.75] text-muted">{c.select.team}</p>
                    <p className="mt-4 text-sm leading-[1.8] text-ink/80">{c.select.services.join(" · ")}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 border-b border-ink pb-1 text-[0.9375rem] font-semibold transition-colors duration-200 group-hover:border-primary group-hover:text-primary">
                    {c.select.ctaLabel}
                    <Icon name="arrowRight" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand id="services-contact" />
    </>
  );
}
