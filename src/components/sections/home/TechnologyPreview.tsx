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
            title={"콘크리트 커팅,\n현경건설의 주특기입니다"}
            description="남겨야 할 구조물은 지키고 필요한 부분만 정확하게. 콘크리트 커팅과 와이어쏘, 자체 장비로 고난도 현장에 대응합니다."
          />
          <ButtonLink href="/equipment" variant="outline-light" arrow className="justify-self-start">
            기술·장비 자세히
          </ButtonLink>
        </div>

        <ul className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
          {technologies.map((t, i) => (
            <li key={t.id} data-reveal className={i === 1 ? "md:mt-12" : i === 2 ? "md:mt-24" : ""}>
              <SiteImage image={t.previewImage} sizes="(min-width: 768px) 33vw, 100vw" />
              <div className="mt-5 flex items-center gap-3">
                <h3 className="text-xl font-bold">{t.name}</h3>
                {t.signature && <span className="bg-accent px-2 py-0.5 text-xs font-semibold">주특기</span>}
              </div>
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
