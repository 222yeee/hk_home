import { CtaBand } from "@/components/CtaBand";
import { ChapterNav } from "@/components/sections/projects/ChapterNav";
import { PortfolioCases } from "@/components/sections/projects/PortfolioCases";
import { PageHero } from "@/components/PageHero";
import { images } from "@/data/images";
import { portfolio } from "@/data/portfolio";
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
      {/* PRJ-01 */}
      <PageHero
        eyebrow="시공실적"
        title={title}
        lead="공사 이름보다, 무엇이 어려웠고 어떻게 풀었는지로 보여드립니다."
        image={images.portfolioHero}
      />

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

      <p className="container-site pb-16 text-sm leading-relaxed text-subtle md:pb-20">
        소개한 내용은 공식 실적 신고 내역이 아니며, 협력 시공은 {company.name} 또는 {company.subBrand}가 실제로 담당한 작업 범위를 기준으로 설명합니다.
      </p>

      {/* PRJ-05 */}
      <CtaBand id="projects-contact" title={"비슷한 현장이 있으신가요?\n공법부터 함께 검토합니다"} />
    </>
  );
}
