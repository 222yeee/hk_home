import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ServiceArea } from "@/components/sections/home/ServiceArea";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { VerifyNote } from "@/components/ui/VerifyNote";
import { equipment, equipmentUsageCases, technologies } from "@/data/equipment";
import { images } from "@/data/images";
import { company } from "@/data/site";
import { isVisible } from "@/lib/site-mode";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "기술·장비",
  description: `주특기 콘크리트 커팅과 와이어쏘 절단, 구조물 해체 기술. 굴삭기·커팅 장비·폐기물 운반 차량을 직접 운용하는 ${company.name}.`,
  path: "/equipment",
});

/** PG-008 기술·장비 */
export default function EquipmentPage() {
  return (
    <>
      <PageHero
        eyebrow="TECHNOLOGY & EQUIPMENT"
        title={"정밀하게 자르고,\n안전하게 해체합니다"}
        lead="콘크리트 커팅은 현경건설의 주특기입니다. 와이어쏘와 자체 장비를 함께 운용해 일반 장비로 접근하기 어려운 현장까지 대응합니다."
        image={images.equipmentHero}
      />

      {/* EQ-01 기술 소개 */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <SectionHeading eyebrow="TECHNOLOGY" title="핵심 기술" />
          <div className="mt-14 space-y-20 md:mt-20 md:space-y-28">
            {technologies.map((t, i) => (
              <article key={t.id} id={t.id} className="grid items-center gap-8 md:grid-cols-2 md:gap-14 lg:gap-20" data-reveal>
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <SiteImage image={t.image} sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <p className="text-sm font-semibold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</p>
                    {t.signature && <span className="bg-accent px-2 py-0.5 text-xs font-semibold text-white">주특기</span>}
                  </div>
                  <h3 className="mt-3 text-heading-sm font-bold md:text-heading">{t.name}</h3>
                  <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">{t.summary}</p>
                  <ul className="mt-7 space-y-3 border-t border-line pt-6">
                    {t.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3">
                        <Icon name="check" className="mt-0.5 size-5 shrink-0 text-accent" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <Link href={t.relatedCase ? `/projects#${t.relatedCase}` : "/projects"} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline hover:underline-offset-4">
                    관련 시공 분야 보기
                    <Icon name="arrowRight" className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EQ-02 장비 목록 */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="EQUIPMENT"
            title="운용 장비"
            description="현장 규모와 조건에 맞춰 장비를 선정합니다. 장비 사진은 실제 보유 장비 사진으로 교체될 예정입니다."
          />
          <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
            {equipment.map((e) => {
              const showSpec = isVisible(e);
              return (
                <li key={e.id} data-reveal>
                  <SiteImage image={e.image} sizes="(min-width: 1024px) 280px, 50vw" />
                  <h3 className="mt-5 text-xl font-bold">{e.name}</h3>
                  <dl className="mt-3 space-y-1.5 text-sm">
                    <div className="flex gap-3">
                      <dt className="w-10 shrink-0 text-subtle">용도</dt>
                      <dd className="text-muted">{e.usage}</dd>
                    </div>
                    {showSpec && e.spec && (
                      <div className="flex gap-3">
                        <dt className="w-10 shrink-0 text-subtle">규격</dt>
                        <dd className="text-muted">{e.spec}</dd>
                      </div>
                    )}
                    {showSpec && e.ownership && (
                      <div className="flex gap-3">
                        <dt className="w-10 shrink-0 text-subtle">구분</dt>
                        <dd className="text-muted">{e.ownership}</dd>
                      </div>
                    )}
                  </dl>
                  <VerifyNote item={e} className="mt-3" />
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* EQ-03 현장별 장비 활용 */}
      <section className="bg-primary py-20 text-white md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <SectionHeading
            tone="light"
            eyebrow="IN THE FIELD"
            title={"현장 조건에 따라\n장비를 조합합니다"}
            description="같은 철거라도 현장 조건에 따라 필요한 장비와 순서가 달라집니다. 대표적인 적용 방식입니다."
          />
          <dl className="grid gap-px bg-line-dark sm:grid-cols-2">
            {equipmentUsageCases.map((u) => (
              <div key={u.title} data-reveal className="bg-primary p-0 py-6 sm:p-8">
                <dt className="text-lg font-bold">{u.title}</dt>
                <dd className="mt-3 leading-relaxed text-white/65">{u.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* EQ-04 */}
      <ServiceArea className="border-t-0" />

      {/* EQ-05 */}
      <CtaBand id="equipment-contact" title={"우리 현장에 맞는 공법,\n함께 검토해 드립니다"} />
    </>
  );
}
