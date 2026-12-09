import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { processSteps } from "@/data/company";
import { customers } from "@/data/customers";
import { company } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "철거서비스",
  description: `건설사·기업, 건물주·개인, 공장·산업시설 고객별 맞춤 철거 서비스. 현장 실사부터 인허가 지원, 철거 시공, 폐기물 처리까지 ${company.name}의 원스톱 서비스.`,
  path: "/services",
});

/** PG-003 철거서비스 (고객 유형 허브) */
export default function ServicesPage() {
  return (
    <>
      {/* SVC-01 */}
      <PageHero
        eyebrow="DEMOLITION SERVICES"
        title={"현장에 맞는 철거,\n고객에 맞는 서비스"}
        lead="같은 철거라도 건설사, 건물주, 산업시설이 고민하는 지점은 다릅니다. 고객 유형에 맞춰 필요한 정보와 서비스를 안내합니다."
      />

      {/* SVC-02 고객 유형 3종 */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <h2 className="sr-only">고객 유형별 서비스</h2>
          <ul className="space-y-16 md:space-y-24">
            {customers.map((c, i) => (
              <li key={c.slug} data-reveal>
                <Link
                  href={`/services/${c.slug}`}
                  className="group grid items-center gap-8 md:grid-cols-2 md:gap-14 lg:gap-20"
                >
                  <div className={`overflow-hidden ${i % 2 === 1 ? "md:order-2" : ""}`}>
                    <SiteImage image={c.hubImage} sizes="(min-width: 768px) 50vw, 100vw" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-3 text-heading-sm font-bold md:text-heading">{c.name}</h3>
                    <p className="mt-3 text-lg font-semibold text-ink/80">{c.select.headline}</p>
                    <p className="mt-4 leading-relaxed text-muted">{c.select.description}</p>
                    <p className="mt-6 text-sm text-muted">
                      {c.select.services.join("  ·  ")}
                    </p>
                    <span className="mt-8 inline-flex items-center gap-2 border-b border-primary pb-1 font-semibold text-primary">
                      {c.name} 상세 보기
                      <Icon name="arrowRight" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SVC-03 공통 시공 과정 */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="PROCESS"
            title="문의부터 마무리까지, 한 번에"
            description="현장 실사와 견적, 필요한 행정 절차, 시공과 폐기물 처리까지 원스톱으로 진행합니다. 견적에는 필요한 행정 절차 비용을 포함해 안내합니다."
          />
          <div className="mt-14 md:mt-20">
            <ProcessSteps steps={processSteps} />
          </div>
        </div>
      </section>

      {/* SVC-04 */}
      <CtaBand id="services-contact" />
    </>
  );
}
