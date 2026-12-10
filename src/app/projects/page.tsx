import { CtaBand } from "@/components/CtaBand";
import { ChapterNav } from "@/components/sections/projects/ChapterNav";
import { PortfolioCases } from "@/components/sections/projects/PortfolioCases";
import { MultiLine } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { images } from "@/data/images";
import { capabilities, portfolio } from "@/data/portfolio";
import { company } from "@/data/site";
import { isPreviewMode, visibleOnly } from "@/lib/site-mode";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "시공실적",
  description: `중·고층 건축물 철거, 철골·산업시설 해체, 구조물 부분 해체, 노후 건축물·내부 철거까지. ${company.name}이 다양한 규모와 조건의 현장을 수행하는 방식을 대표 시공 유형으로 소개합니다.`,
  path: "/projects",
});

/**
 * PG-007 시공실적 — 게시판이 아닌 정적 기업 포트폴리오
 * 대표 시공 유형을 "장(chapter)"으로 구성하고, 장마다 다른 편집 레이아웃을 쓴다.
 * 데이터: src/data/portfolio.ts (사례 추가·누적을 전제로 하지 않음)
 */
export default function ProjectsPage() {
  const cases = visibleOnly(portfolio);
  const hasExamples = cases.some((c) => !c.verified);
  const title = "규모도 조건도 다른 현장,\n경험으로 해결합니다";

  return (
    <>
      {/* PRJ-01 몰입형 머리 */}
      <section className="relative isolate flex min-h-[600px] items-end overflow-hidden bg-primary-deep text-white md:h-[min(90svh,860px)]">
        <div className="absolute inset-0 -z-20" data-scroll-zoom>
          <SiteImage image={images.portfolioHero} sizes="100vw" fill priority badgePosition="top-right" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-deep via-primary-deep/60 to-primary-deep/20" />
        <div className="container-site w-full pb-10 pt-32 md:pb-14">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
            <div className="animate-fade-in">
              <p className="eyebrow mb-5 text-white/60">PORTFOLIO · 시공실적</p>
              <h1 className="text-display-sm font-bold md:text-display">
                <MultiLine text={title} />
              </h1>
            </div>
            <p className="animate-fade-in max-w-lg leading-relaxed text-white/75 md:text-lg lg:pb-2">
              시공 건수를 나열하지 않습니다. 높은 건물, 복잡한 철골 구조, 남겨야 할 구조, 가까운 이웃처럼 현장마다 다른 조건을 {company.shortName}이
              어떤 계획과 장비로 풀어내는지 대표 시공 유형으로 보여드립니다.
            </p>
          </div>

          {cases.length > 0 && (
            <ol className="mt-14 grid border-t border-white/20 sm:grid-cols-2 md:mt-20 lg:grid-cols-5">
              {cases.map((c, i) => (
                <li key={c.id} className="border-b border-white/10 sm:odd:border-r sm:even:pl-5 lg:border-b-0 lg:border-r lg:pl-5 lg:first:pl-0 lg:last:border-r-0">
                  <a href={`#${c.id}`} className="group flex items-baseline gap-3 py-4 pr-4 transition-colors duration-200 lg:block lg:py-6">
                    <span className="text-sm tabular-nums text-white/50 group-hover:text-accent-soft">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-semibold text-white/85 group-hover:text-white lg:mt-2 lg:block">{c.discipline}</span>
                  </a>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {hasExamples && isPreviewMode && (
        <div className="border-b border-notice/20 bg-notice-soft">
          <p className="container-site py-4 text-sm leading-relaxed text-notice">
            <strong>미리보기 안내</strong> · 아래 사례는 AI 생성 이미지와 공종 설명으로 구성한 <strong>디자인 검수용 예시</strong>이며 실제 시공 사례가 아닙니다. 실제
            공사명·발주처·지역·기간·금액은 쓰지 않았으며, 공개 모드에서는 자동으로 숨겨집니다. 실제 사례는 사진과 공개 승인을 확인한 뒤 교체합니다.
          </p>
        </div>
      )}

      {cases.length > 0 ? (
        <>
          <ChapterNav chapters={cases.map((c) => ({ id: c.id, label: c.discipline }))} />
          <PortfolioCases cases={cases} />
        </>
      ) : (
        <section className="py-20 md:py-28">
          <div className="container-site max-w-3xl">
            <p className="text-2xl font-bold md:text-3xl">대표 시공 사례를 정리하고 있습니다</p>
            <p className="mt-4 leading-relaxed text-muted">상담 시 현장 조건과 비슷한 시공 경험과 적용 공법을 자세히 안내해 드립니다.</p>
          </div>
        </section>
      )}

      {/* PRJ-04 대응 공종 */}
      <section className="bg-surface py-20 md:py-28" aria-labelledby="capabilities-title">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4" data-reveal>
            <p className="eyebrow mb-4 text-accent">CAPABILITIES</p>
            <h2 id="capabilities-title" className="text-heading-sm font-bold md:text-heading">
              이런 공사도
              <br />
              함께 검토합니다
            </h2>
            <p className="mt-5 leading-relaxed text-muted">소개한 유형 외에도 현장 조건에 맞춰 공법을 조합합니다. 비슷한 현장이라면 먼저 상담해 보세요.</p>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8" data-reveal>
            {capabilities.map((x, i) => (
              <li key={x.title} className="grid grid-cols-[2.5rem_1fr] border-t border-primary/10 py-5">
                <span className="pt-0.5 text-sm font-semibold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-bold">{x.title}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{x.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed text-subtle lg:col-span-8 lg:col-start-5">
            소개된 내용은 공식 실적 신고 내역이 아니며, 건설사 협력 시공의 경우 {company.name} 또는 {company.subBrand}가 실제로 담당한 작업 범위를 기준으로
            설명합니다.
          </p>
        </div>
      </section>

      {/* PRJ-05 */}
      <CtaBand id="projects-contact" image={images.ctaProjects} title={"비슷한 현장이 있으신가요?\n조건을 알려주시면 공법부터 검토합니다"} />
    </>
  );
}
