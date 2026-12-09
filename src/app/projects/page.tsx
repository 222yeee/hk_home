import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ProjectGallery } from "@/components/sections/projects/ProjectGallery";
import { customerLabel } from "@/data/customers";
import { projects } from "@/data/projects";
import { company } from "@/data/site";
import { isPreviewMode, visibleOnly } from "@/lib/site-mode";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "시공실적",
  description: `콘크리트 커팅, 구조물 해체, 산업시설·내부 철거 등 ${company.name}의 시공 분야와 현장별 담당 공종을 소개합니다.`,
  path: "/projects",
});

/** PG-007 시공실적 */
export default function ProjectsPage() {
  const list = visibleOnly(projects);
  const hasExamples = list.some((p) => !p.verified);

  return (
    <>
      {/* PRJ-01 */}
      <PageHero
        eyebrow="PROJECTS"
        title={"현장마다 다른 조건,\n기술로 해결합니다"}
        lead="건설사 협력 현장부터 건물주·산업시설 현장까지, 실제로 담당한 공종과 작업 범위를 중심으로 소개합니다."
      />

      <section className="py-16 md:py-24">
        <div className="container-site">
          {hasExamples && isPreviewMode && (
            <p className="mb-10 border-l-2 border-notice bg-notice-soft px-5 py-4 text-sm leading-relaxed text-notice">
              현재 목록은 레이아웃 확인을 위한 <strong>공종별 예시</strong>이며 실제 시공 사례가 아닙니다. 실제 참여 사례는 수행 주체·참여 형태·담당 공종과
              사진, 공개 승인을 확인한 뒤 교체합니다. 공개 모드에서는 자동으로 숨겨집니다.
            </p>
          )}

          {list.length > 0 ? (
            <ProjectGallery projects={list} labels={customerLabel} showVerifyNotes={isPreviewMode} />
          ) : (
            <div className="border-y border-line py-16 text-center">
              <p className="text-xl font-bold">시공 사례를 정리하고 있습니다</p>
              <p className="mt-3 text-muted">상담 시 현장 조건과 유사한 시공 경험을 자세히 안내해 드립니다.</p>
            </div>
          )}

          <p className="mt-14 text-sm leading-relaxed text-subtle">
            소개된 사례는 공식 실적 신고 내역이 아니며, 건설사 협력 시공의 경우 {company.name} 또는 {company.subBrand}가 실제로 담당한 작업 범위를 기준으로
            설명합니다.
          </p>
        </div>
      </section>

      {/* PRJ-05 */}
      <CtaBand id="projects-contact" title={"비슷한 현장이 있으신가요?\n조건을 알려주시면 검토해 드립니다"} />
    </>
  );
}
