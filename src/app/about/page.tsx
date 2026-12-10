import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { LicenseSamples } from "@/components/sections/about/LicenseSamples";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { VerifyNote } from "@/components/ui/VerifyNote";
import { ceoMessage, history, principles } from "@/data/company";
import { images } from "@/data/images";
import { company } from "@/data/site";
import { isImageVisible, isVisible, visibleOnly } from "@/lib/site-mode";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "회사소개",
  description: `${company.subBrand}의 기술을 잇는 ${company.name}. ${company.experience} 철거 현장 경험과 전문 시공 역량으로 책임 있는 철거를 약속합니다.`,
  path: "/about",
});

/** PG-002 회사소개 */
export default function AboutPage() {
  const timeline = visibleOnly(history);
  const licenseItems = [
    { title: "건설업 등록증", caption: "실제 등록증 확보 후 교체 예정입니다.", image: images.licenseRegistration },
    { title: "면허 수첩", caption: "실제 면허 수첩 확보 후 교체 예정입니다.", image: images.licenseBooklet },
  ].filter((i) => isImageVisible(i.image));

  return (
    <>
      {/* ABOUT-01 */}
      <PageHero
        eyebrow="ABOUT US"
        title={`${company.subBrand}의 기술을 잇는\n${company.name}`}
        lead={`${company.subBrand}에서 이어온 ${company.experience}의 철거 현장 경험 위에 법인의 전문 시공 역량을 더했습니다. 건설사 협력 현장에서 검증한 기술로, 이제 고객과 직접 만나 책임 시공을 약속합니다.`}
        image={images.aboutHero}
      />

      {/* ABOUT-02 대표 메시지 (초안 — 승인 전 공개 모드에서 숨김) */}
      {isVisible(ceoMessage) && (
        <section className="py-20 md:py-28">
          <div className="container-site grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-20">
            <div data-reveal>
              <p className="eyebrow mb-4 text-accent">MESSAGE</p>
              <h2 className="text-heading-sm font-bold md:text-heading">{ceoMessage.heading}</h2>
              <VerifyNote item={ceoMessage} className="mt-4" />
            </div>
            <div data-reveal className="space-y-5 text-[1.0625rem] leading-[1.85] text-muted">
              {ceoMessage.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="pt-4 font-semibold text-ink">{ceoMessage.signature}</p>
            </div>
          </div>
        </section>
      )}

      {/* 브랜드 관계 + ABOUT-03 연혁 */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="HISTORY"
            title="현장 경험이 기업이 되기까지"
            description={`${company.subBrand}와 ${company.name}은 현재 모두 운영 중입니다. ${company.name}은 ${company.subBrand}의 현장 기술과 경험을 바탕으로 설립된 법인으로, 더 큰 현장과 직접 계약을 책임집니다.`}
          />

          <div className="mt-12 grid gap-px bg-line md:mt-16 md:grid-cols-2">
            {[
              { name: company.subBrand, type: "개인사업자 · 현재 운영 중", since: `${company.subBrandOpened} 개업`, desc: "철거 현장 경험을 이어온 철거 전문 개인사업자. 건설사 협력 현장 중심의 철거·해체 시공." },
              { name: company.name, type: "법인사업자 · 주 브랜드", since: `${company.corporationOpened} 개업`, desc: "철거특공대의 기술을 이어 전문 시공 역량과 자체 장비를 갖추고, 다양한 규모의 철거 공사를 직접 수주·시공." },
            ].map((b) => (
              <div key={b.name} className="bg-surface py-6 md:px-10 md:first:pl-0">
                <p className="text-sm text-muted">{b.type}</p>
                <p className="mt-2 text-2xl font-bold">{b.name}</p>
                <p className="mt-1 text-sm font-semibold text-accent">{b.since}</p>
                <p className="mt-4 leading-relaxed text-muted">{b.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-16">
          <ol className="relative border-l border-primary/15 md:ml-40 lg:col-span-8">
            {timeline.map((h) => (
              <li key={h.title} data-reveal className="relative pb-10 pl-8 last:pb-0 md:pl-12">
                <span className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-accent" aria-hidden />
                <p className="text-sm font-semibold tabular-nums text-accent md:absolute md:-left-40 md:top-1 md:w-32 md:text-right md:text-base">
                  {h.date ?? "확인 중"}
                </p>
                <h3 className="mt-1 text-lg font-bold md:mt-0 md:text-xl">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{h.description}</p>
                <VerifyNote item={h} className="mt-2" />
              </li>
            ))}
          </ol>
          <figure className="lg:col-span-4 lg:self-start lg:sticky lg:top-28" data-reveal>
            <SiteImage image={images.aboutGear} sizes="(min-width: 1024px) 380px, 100vw" aspectClassName="aspect-[16/10] lg:aspect-[4/5]" />
            <figcaption className="mt-4 text-sm leading-relaxed text-muted">현장에서 배운 것을 기업의 기준으로 — {company.subBrand}의 경험이 {company.name}의 시공 원칙이 되었습니다.</figcaption>
          </figure>
          </div>
        </div>
      </section>

      {/* ABOUT-04 면허 및 인증 — 사업자등록증과 건설업 등록증은 별개. 실제 자료 확인 전 샘플 */}
      {licenseItems.length > 0 && (
        <section className="py-20 md:py-28">
          <div className="container-site grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-20">
            <div data-reveal>
              <SectionHeading
                eyebrow="LICENSE"
                title="면허 및 등록 현황"
                description="철거·해체 전문건설업 면허를 갖추고 있습니다. 공식 업종명과 등록일, 유효 상태는 건설업 등록증 확인 후 이곳에 공개합니다."
              />
              <p className="mt-6 border-l-2 border-notice bg-notice-soft px-4 py-3 text-sm leading-relaxed text-notice">
                현재 이미지는 SAMPLE 표시가 들어간 문서형 예시 이미지이며 실제 증명서가 아닙니다. 사업자등록증은 면허 증빙으로 사용하지 않습니다.
              </p>
            </div>
            <LicenseSamples items={licenseItems} />
          </div>
        </section>
      )}

      {/* ABOUT-05 시공 원칙 */}
      <section className={`${licenseItems.length > 0 ? "bg-surface" : ""} py-20 md:py-28`}>
        <div className="container-site">
          <SectionHeading eyebrow="PRINCIPLES" title="현경건설의 시공 원칙" />
          <ol className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-12">
            {principles.map((p, i) => (
              <li key={p.title} data-reveal className="border-t-2 border-primary pt-6">
                <p className="text-sm font-semibold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-xl font-bold md:text-2xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ABOUT-06 */}
      <CtaBand id="about-contact" />
    </>
  );
}
