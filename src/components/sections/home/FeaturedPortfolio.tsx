import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { portfolio } from "@/data/portfolio";
import { isPreviewMode, visibleOnly } from "@/lib/site-mode";
import { PortfolioPreview } from "./PortfolioPreview";

/**
 * HOME-05 시공 역량 포트폴리오 미리보기
 * 최근 게시물이 아닌 "대표 시공 유형"을 보여 주고 시공실적 페이지 → 견적문의로 연결한다.
 * 공개 가능한 사례가 없으면(공개 모드 + 미검증) 섹션을 렌더링하지 않는다.
 */
export function FeaturedPortfolio() {
  const cases = visibleOnly(portfolio);
  if (cases.length === 0) return null;
  const hasExamples = cases.some((c) => !c.verified);

  return (
    <section className="overflow-hidden bg-surface py-20 md:py-28" aria-labelledby="home-portfolio-title">
      <div className="container-site">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow mb-4 text-accent">PORTFOLIO</p>
            <h2 id="home-portfolio-title" className="text-heading-sm font-bold md:text-[2.5rem] md:leading-[1.25]">
              현장의 조건이
              <br />
              공법을 결정합니다
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">
              시공 건수를 나열하기보다, 규모와 조건이 다른 현장을 어떻게 계획하고 수행하는지 보여드립니다.
              {hasExamples && isPreviewMode && (
                <span className="mt-2 block text-sm text-notice">현재 이미지와 사례는 AI로 구성한 공종 예시이며, 실제 사례로 교체 예정입니다.</span>
              )}
            </p>
          </div>
          <Link href="/projects" className="group inline-flex items-center gap-2 font-semibold text-primary">
            포트폴리오 전체 보기
            <Icon name="arrowRight" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 md:mt-16">
          <PortfolioPreview
            showExampleNote={isPreviewMode}
            items={cases.map((c) => ({
              id: c.id,
              discipline: c.discipline,
              disciplineEn: c.disciplineEn,
              summary: c.summary,
              teaser: c.teaser,
              example: !c.verified,
            }))}
          />
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-primary/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted">비슷한 조건의 현장이 있으신가요? 도면이나 사진이 없어도 상담할 수 있습니다.</p>
          <ButtonLink href="/contact" variant="primary" arrow className="self-start sm:self-auto">
            현장 조건으로 견적문의
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
