import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { LicenseSamples } from "@/components/sections/about/LicenseSamples";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { VerifyNote } from "@/components/ui/VerifyNote";
import { ceoMessage, history } from "@/data/company";
import { ceoPortrait, images } from "@/data/images";
import { company } from "@/data/site";
import { isImageVisible, isPreviewMode, isVisible, visibleOnly } from "@/lib/site-mode";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "회사소개",
  description: `${company.name}은 ${company.experience} 철거 현장 경험과 자체 장비로 건축물부터 산업시설까지 수행하는 종합 철거 전문기업입니다.`,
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
        eyebrow="회사소개"
        title={"현장에서 쌓은 경험,\n기술로 이어온 신뢰."}
        lead={`${company.experience} 철거 현장에서 쌓은 경험을 바탕으로 건축물과 구조물, 산업시설을 해체하는 종합 철거 전문기업입니다.`}
        image={images.aboutHero}
      />

      {/* ABOUT-02 대표 인사말 — 왼쪽 제목·사진, 오른쪽 한 단 본문(읽기 좋은 줄 길이) */}
      {isVisible(ceoMessage) && (
        <section className="py-20 md:py-28">
          <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5" data-reveal>
              <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
                <p className="eyebrow text-mid">대표 인사말</p>
                <h2 className="mt-6 text-[1.875rem] font-bold leading-[1.35] tracking-[-0.04em] md:text-[2.5rem]">
                  {ceoMessage.heading.split(", ").map((part, i, arr) => (
                    <span key={part} className="lg:block">
                      {part}
                      {i < arr.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </h2>
                {ceoPortrait ? (
                  <SiteImage image={ceoPortrait} sizes="(min-width: 1024px) 280px, 50vw" className="mt-10 max-w-[16rem]" />
                ) : (
                  isPreviewMode && (
                    <div className="mt-10 flex aspect-[4/5] max-w-[13rem] flex-col items-center justify-center gap-2 border border-dashed border-line bg-surface px-4 text-center text-xs text-subtle">
                      <span className="text-sm font-semibold text-muted">대표 사진 자리</span>
                      <span>세로 4:5 · images.ts의 ceoPortrait</span>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="lg:col-span-7" data-reveal>
              <div className="max-w-[40rem] border-t border-ink pt-10">
                {ceoMessage.paragraphs.map((p, i) => {
                  const first = i === 0;
                  const last = i === ceoMessage.paragraphs.length - 1 && ceoMessage.paragraphs.length > 2;
                  if (first) {
                    return (
                      <p key={p} className="text-[1.1875rem] font-bold leading-[1.7] tracking-[-0.02em] text-ink md:text-[1.3125rem]">
                        {p}
                      </p>
                    );
                  }
                  if (last) {
                    return (
                      <p key={p} className="mt-10 border-l-2 border-primary pl-5 text-[1.0625rem] font-semibold leading-[1.8] text-primary md:text-[1.125rem]">
                        {p}
                      </p>
                    );
                  }
                  return (
                    <p key={p} className="mt-7 break-keep text-[1.0625rem] leading-[1.95] text-ink/80 md:text-[1.125rem]">
                      {p}
                    </p>
                  );
                })}
                <p className="mt-14 flex items-center justify-end gap-4 text-[1.0625rem] font-bold text-ink">
                  <span className="h-px w-10 bg-ink/40" aria-hidden />
                  {ceoMessage.signature}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ABOUT-03 연혁 — 연도와 내용을 나란히 놓은 표 형식 */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
              <SectionHeading eyebrow="연혁" title="주요 연혁" />
            </div>
          </div>
          <ol className="border-t border-ink lg:col-span-8">
            {timeline.map((h) => (
              <li key={h.title} data-reveal className="grid gap-2 border-b border-line py-8 sm:grid-cols-[11rem_1fr] sm:gap-8 md:py-10">
                <p className={`text-2xl font-bold tabular-nums tracking-[-0.03em] md:text-[1.75rem] ${h.date ? "text-primary" : "text-subtle"}`}>
                  {h.date ?? "확인 중"}
                </p>
                <div>
                  <h3 className="text-lg font-bold tracking-[-0.02em] md:text-xl">{h.title}</h3>
                  <p className="mt-2 leading-[1.8] text-muted">{h.description}</p>
                  <VerifyNote item={h} className="mt-2" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ABOUT-04 면허 및 인증 — 사업자등록증과 건설업 등록증은 별개. 실제 자료 확인 전 샘플 */}
      {licenseItems.length > 0 && (
        <section className="py-20 md:py-28">
          <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-5" data-reveal>
              <SectionHeading
                eyebrow="면허·등록"
                title="면허 및 등록 현황"
                description="철거·해체 전문건설업 면허를 갖추고 있습니다. 공식 업종명과 등록일, 유효 상태는 건설업 등록증 확인 후 이곳에 공개합니다."
              />
              <p className="mt-8 border-l-2 border-notice pl-4 text-sm leading-relaxed text-notice">
                현재 이미지는 SAMPLE 표시가 들어간 문서형 예시 이미지이며 실제 증명서가 아닙니다. 사업자등록증은 면허 증빙으로 사용하지 않습니다.
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <LicenseSamples items={licenseItems} />
            </div>
          </div>
        </section>
      )}

      {/* ABOUT-06 */}
      <CtaBand id="about-contact" />
    </>
  );
}
