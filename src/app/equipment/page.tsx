import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { VerifyNote } from "@/components/ui/VerifyNote";
import { equipment, technologies } from "@/data/equipment";
import { images } from "@/data/images";
import { company } from "@/data/site";
import { isVisible } from "@/lib/site-mode";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "기술·장비",
  description: `건축물·구조물 해체, 철골·산업시설 해체, 절단 해체까지 현장 조건에 맞춘 철거 공법. 굴삭기·절단 장비·폐기물 운반 차량을 직접 운용하는 ${company.name}.`,
  path: "/equipment",
});

/** PG-008 기술·장비 */
export default function EquipmentPage() {
  return (
    <>
      <PageHero
        eyebrow="기술·장비"
        title={"장비가 있어야\n선택지가 넓어집니다"}
        lead="장비를 직접 운용하기에 수급을 기다리지 않고, 현장 조건에 맞춰 바로 조합해 투입합니다."
        image={images.equipmentHero}
      />

      {/* EQ-01 기술 소개 */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="철거 공법"
            title="조건이 공법을 정합니다"
          />
          <div className="mt-12 space-y-14 md:mt-16 md:space-y-20">
            {technologies.map((t, i) => (
              <article key={t.id} id={t.id} data-reveal>
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
                  <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2 lg:col-start-7" : ""}`}>
                    <p className="label text-mid">공법 {String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-3 text-[1.625rem] font-bold tracking-[-0.04em] md:text-[2rem]">{t.name}</h3>
                    <p className="mt-3 leading-[1.75] text-muted">{t.summary}</p>
                    <ul className="mt-6 border-t border-ink">
                      {t.points.map((pt, j) => (
                        <li key={pt} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-3">
                          <span className="label pt-1 text-mid">{String(j + 1).padStart(2, "0")}</span>
                          <span className="leading-relaxed">{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <ButtonLink href={t.relatedCase ? `/projects#${t.relatedCase}` : "/projects"} variant="text" arrow className="mt-4">
                      관련 시공 분야 보기
                    </ButtonLink>
                  </div>
                  <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-1 lg:col-start-1 lg:row-start-1" : ""}`}>
                    <SiteImage image={t.image} sizes="(min-width: 1024px) 600px, 100vw" aspectClassName="aspect-[3/2]" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EQ-02 장비 목록 — 사양표 */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="운용 장비"
            title="직접 운용하는 장비"
          />
          <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
            {equipment.map((e, i) => {
              const showSpec = isVisible(e);
              const rows: [string, string][] = [
                ["용도", e.usage],
                ...(showSpec && e.spec ? ([["규격", e.spec]] as [string, string][]) : []),
                ...(showSpec && e.ownership ? ([["구분", e.ownership]] as [string, string][]) : []),
              ];
              return (
                <li key={e.id} data-reveal className="group">
                  <SiteImage
                    image={e.image}
                    sizes="(min-width: 1024px) 400px, 50vw"
                    aspectClassName="aspect-[3/2]"
                    imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                  <div className="mt-5 flex items-baseline gap-3">
                    <span className="label text-mid">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="text-xl font-bold tracking-[-0.03em]">{e.name}</h3>
                  </div>
                  <dl className="mt-4 border-t border-ink text-sm">
                    {rows.map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[3.5rem_1fr] gap-3 border-b border-line py-3">
                        <dt className="pt-0.5 font-semibold text-subtle">{k}</dt>
                        <dd className="leading-relaxed text-ink/80">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <VerifyNote item={e} className="mt-3" />
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* EQ-05 */}
      <CtaBand id="equipment-contact" title={"우리 현장에 맞는 공법,\n함께 검토해 드립니다"} />
    </>
  );
}
