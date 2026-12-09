import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { customerLabel } from "@/data/customers";
import { projects } from "@/data/projects";
import { isPreviewMode, visibleOnly } from "@/lib/site-mode";

/** HOME-05 주요 실적 — 공개 가능한 사례가 없으면 섹션을 렌더링하지 않는다 */
export function FeaturedProjects() {
  const visible = visibleOnly(projects);
  const featured = (visible.filter((p) => p.featured).length ? visible.filter((p) => p.featured) : visible).slice(0, 3);
  if (featured.length === 0) return null;
  const [lead, ...rest] = featured;
  const hasExamples = featured.some((p) => !p.verified);

  return (
    <section className="bg-surface py-20 md:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="PROJECTS"
            title="주요 시공 분야"
            description={
              hasExamples && isPreviewMode
                ? "공종 이해를 돕기 위한 예시입니다. 실제 참여 사례는 담당 공종과 함께 확인 후 공개합니다."
                : "현장마다 다른 조건을, 기술과 경험으로 풀어냅니다."
            }
          />
          <Link href="/projects" className="group inline-flex shrink-0 items-center gap-2 font-semibold text-primary">
            시공실적 전체 보기
            <Icon name="arrowRight" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-12 lg:gap-10">
          <Link href="/projects" className="group lg:col-span-7" data-reveal>
            <SiteImage image={lead.images.after} sizes="(min-width: 1024px) 700px, 100vw" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
            <ProjectCaption workType={lead.workType} title={lead.title} customer={customerLabel[lead.customer]} large />
          </Link>
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-10">
            {rest.map((p) => (
              <Link key={p.id} href="/projects" className="group grid gap-0 lg:grid-cols-[1fr_1fr] lg:gap-6" data-reveal>
                <SiteImage image={p.images.after} sizes="(min-width: 1024px) 240px, 50vw" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
                <ProjectCaption workType={p.workType} title={p.title} customer={customerLabel[p.customer]} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCaption({ workType, title, customer, large }: { workType: string; title: string; customer: string; large?: boolean }) {
  return (
    <div className="mt-5 lg:mt-4">
      <p className="text-sm font-semibold text-accent">
        {workType} <span className="font-normal text-subtle">· {customer}</span>
      </p>
      <h3 className={`mt-2 font-bold group-hover:underline group-hover:underline-offset-4 ${large ? "text-xl md:text-2xl" : "text-lg"}`}>{title}</h3>
    </div>
  );
}
