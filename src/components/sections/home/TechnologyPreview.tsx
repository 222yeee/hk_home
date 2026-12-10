import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { equipment, technologies } from "@/data/equipment";

/** HOME-06 기술·장비 */
export function TechnologyPreview() {
  return (
    <section className="bg-primary py-20 text-white md:py-28">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            tone="light"
            eyebrow="TECHNOLOGY & EQUIPMENT"
            title={"현장에 맞는 공법,\n직접 운용하는 장비"}
            description="건축물 해체부터 철골·산업시설, 보존 구조가 맞닿은 부분 해체까지. 현장 조건에 맞춰 공법을 조합하고, 자체 장비로 안정적으로 시공합니다."
          />
          <ButtonLink href="/equipment" variant="outline-light" arrow className="justify-self-start">
            기술·장비 자세히
          </ButtonLink>
        </div>

        <ul className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
          {technologies.map((t, i) => (
            <li key={t.id} data-reveal className={i === 1 ? "md:mt-12" : i === 2 ? "md:mt-24" : ""}>
              <SiteImage image={t.previewImage} sizes="(min-width: 768px) 33vw, 100vw" />
              <h3 className="mt-5 text-xl font-bold">{t.name}</h3>
              <p className="mt-2.5 leading-relaxed text-white/65">{t.summary}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col gap-4 border-t border-line-dark pt-8 md:flex-row md:items-center md:gap-10">
          <p className="eyebrow shrink-0 text-white/50">EQUIPMENT</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-lg font-semibold">
            {equipment.map((e) => (
              <li key={e.id}>{e.name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
