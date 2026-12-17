import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SiteImage } from "@/components/ui/SiteImage";
import { portfolio } from "@/data/portfolio";
import { isPreviewMode, visibleOnly } from "@/lib/site-mode";
import type { PortfolioCase } from "@/types/content";

/**
 * HOME-05 PROJECTS — 최신 게시물이 아닌 "대표 시공 유형" 인덱스.
 * 왼쪽에 대표 사례 1건(조금 크게), 오른쪽에 나머지를 작은 2×2로. 설명은 공종명만.
 * 공개 가능한 사례가 없으면(공개 모드 + 미검증) 섹션을 렌더링하지 않는다.
 */
function CaseLink({ c, index, lead = false }: { c: PortfolioCase; index: number; lead?: boolean }) {
  return (
    <Link href={`/projects#${c.id}`} className="group block">
      <div className="overflow-hidden">
        <SiteImage
          image={c.teaser}
          sizes={lead ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1024px) 290px, 50vw"}
          aspectClassName={lead ? "aspect-[4/3]" : "aspect-[3/2]"}
          imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        />
      </div>
      <p className="mt-4 flex items-baseline gap-3">
        <span className="label shrink-0 text-mid">{String(index + 1).padStart(2, "0")}</span>
        <span
          className={`font-bold tracking-[-0.03em] transition-colors duration-200 group-hover:text-primary ${lead ? "text-xl md:text-[1.375rem]" : "text-[1.0625rem]"}`}
        >
          {c.discipline}
        </span>
        <Icon name="arrowRight" className="ml-auto size-4 shrink-0 self-center text-subtle transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
      </p>
      {lead && <p className="mt-2 leading-[1.7] text-muted">{c.difficulty}</p>}
    </Link>
  );
}

export function FeaturedPortfolio() {
  const cases = visibleOnly(portfolio);
  if (cases.length === 0) return null;
  const [lead, ...rest] = cases;
  const others = rest.slice(0, 4);
  const hasExamples = cases.some((c) => !c.verified);

  return (
    <section className="bg-white py-20 md:py-28" aria-labelledby="home-portfolio-title">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-mid">PROJECTS</p>
            <h2 id="home-portfolio-title" className="mt-6 text-heading-sm font-bold md:text-heading">
              {hasExamples ? "주요 공종 예시" : "주요 시공 사례"}
            </h2>
            {hasExamples && isPreviewMode && (
              <p className="mt-3 text-sm text-notice">현재 사례는 AI 이미지로 구성한 공종 예시이며 실제 사례로 교체 예정입니다.</p>
            )}
          </div>
          <ButtonLink href="/projects" variant="text" arrow className="shrink-0 self-start md:self-auto">
            시공사례 전체 보기
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-10 md:mt-14 lg:grid-cols-2">
          <div data-reveal>
            <CaseLink c={lead} index={0} lead />
          </div>
          {others.length > 0 && (
            <ul className="grid grid-cols-2 gap-x-6 gap-y-8">
              {others.map((c, i) => (
                <li key={c.id} data-reveal>
                  <CaseLink c={c} index={i + 1} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
