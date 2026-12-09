import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { VerifyNote } from "@/components/ui/VerifyNote";
import { strengths } from "@/data/company";
import { images } from "@/data/images";
import { visibleOnly } from "@/lib/site-mode";

/** HOME-04 핵심 경쟁력 — 텍스트 중심, 번호 목록 */
export function Strengths() {
  const items = visibleOnly(strengths);
  return (
    <section className="py-20 md:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start" data-reveal>
          <SectionHeading
            eyebrow="WHY HYUNKYUNG"
            title={"철거에 필요한 모든 과정을\n해결하는 전문 기업"}
            description="철거를 잘하는 것은 기본입니다. 현장 실사와 계획, 행정 절차, 시공, 폐기물 처리까지 한 곳에서 책임지는 것이 현경건설의 방식입니다."
          />
          <ButtonLink href="/about" variant="outline" className="mt-9" arrow>
            회사소개
          </ButtonLink>
          <SiteImage
            image={images.strengthSiteReview}
            sizes="(min-width: 1024px) 440px, 100vw"
            className="mt-12 lg:max-w-[22rem]"
            aspectClassName="aspect-[16/10] lg:aspect-[4/5]"
          />
        </div>
        <ol className="border-b border-line">
          {items.map((s, i) => (
            <li key={s.title} data-reveal className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-line py-7 md:grid-cols-[4.5rem_1fr] md:py-9">
              <span className="pt-1 text-sm font-semibold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-lg font-bold md:text-[1.375rem]">{s.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted">{s.description}</p>
                <VerifyNote item={s} className="mt-3" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
