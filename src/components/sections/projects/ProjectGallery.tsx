"use client";

import { useState } from "react";
import { Dialog } from "@/components/ui/ImageDialog";
import { Icon } from "@/components/ui/Icon";
import { SiteImage } from "@/components/ui/SiteImage";
import type { CustomerSlug, Project } from "@/types/content";

type Filter = "all" | CustomerSlug;

/** PRJ-02 목록 + PRJ-04 필터(고객 유형) + PRJ-03 상세(모달) */
export function ProjectGallery({
  projects,
  labels,
  showVerifyNotes,
}: {
  projects: Project[];
  labels: Record<CustomerSlug, string>;
  showVerifyNotes: boolean;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const list = filter === "all" ? projects : projects.filter((p) => p.customer === filter);
  const current = projects.find((p) => p.id === openId) ?? null;

  const filters: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: "전체", count: projects.length },
    ...(Object.keys(labels) as CustomerSlug[]).map((k) => ({
      key: k,
      label: labels[k],
      count: projects.filter((p) => p.customer === k).length,
    })),
  ];

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="고객 유형 필터">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
            disabled={f.count === 0}
            className="h-10 border border-primary/15 px-4 text-sm font-medium text-muted transition-colors duration-200 hover:border-primary hover:text-ink disabled:opacity-40 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-white"
          >
            {f.label}
            <span className="ml-1.5 tabular-nums opacity-60">{f.count}</span>
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {list.map((p) => (
          <li key={p.id} className="animate-fade-in">
            <button type="button" onClick={() => setOpenId(p.id)} className="group block w-full text-left" aria-haspopup="dialog">
              <span className="block overflow-hidden">
                <SiteImage
                  image={p.images.after}
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </span>
              <span className="mt-5 flex items-center gap-2 text-sm">
                <span className="font-semibold text-accent">{p.workType}</span>
                <span className="text-subtle">· {labels[p.customer]}</span>
              </span>
              <span className="mt-2 flex items-start justify-between gap-4">
                <span className="text-lg font-bold group-hover:underline group-hover:underline-offset-4">{p.title}</span>
                <Icon name="arrowRight" className="mt-1 size-5 shrink-0 text-subtle transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
              </span>
              {showVerifyNotes && !p.verified && (
                <span className="mt-2 block text-xs font-medium text-notice">AI·임시 이미지 기반 시공 예시</span>
              )}
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={current !== null} onClose={() => setOpenId(null)} label={current?.title ?? "시공 사례 상세"}>
        {current && <ProjectDetail project={current} label={labels[current.customer]} showVerifyNotes={showVerifyNotes} />}
      </Dialog>
    </>
  );
}

function ProjectDetail({ project: p, label, showVerifyNotes }: { project: Project; label: string; showVerifyNotes: boolean }) {
  const pending = "확인 후 공개";
  const rows: [string, string][] = [
    ["공사 유형", p.workType],
    ["고객 유형", label],
    ["지역", p.region ?? pending],
    ["기간", p.period ?? pending],
    ["수행 주체", p.performer ?? pending],
    ["참여 형태", p.participation ?? pending],
    ["사용 장비", p.equipment.join(", ")],
  ];
  return (
    <article>
      <div className="grid gap-px bg-line sm:grid-cols-2">
        {(["before", "after"] as const).map((stage) => (
          <figure key={stage} className="relative bg-white">
            <SiteImage image={p.images[stage]} sizes="(min-width: 640px) 480px, 100vw" badgePosition="bottom-right" />
            <figcaption className="absolute left-0 top-0 bg-primary px-3 py-1.5 text-xs font-semibold text-white">
              {stage === "before" ? "시공 전" : "시공 후"}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="p-6 md:p-10">
        {showVerifyNotes && !p.verified && (
          <p className="mb-6 border-l-2 border-notice bg-notice-soft px-4 py-3 text-sm text-notice">
            {p.note ?? "실제 시공 사례 아님"} · 실제 사례로 교체 전에는 실적으로 공개하지 않습니다.
          </p>
        )}
        <p className="text-sm font-semibold text-accent">{p.workType}</p>
        <h2 className="mt-2 pr-10 text-2xl font-bold md:text-[1.75rem]">{p.title}</h2>
        <p className="mt-4 leading-relaxed text-muted">{p.scope}</p>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold text-subtle">현장 난점</h3>
            <p className="mt-2 leading-relaxed">{p.challenge}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-subtle">해결 방법</h3>
            <p className="mt-2 leading-relaxed">{p.solution}</p>
          </div>
        </div>

        <dl className="mt-8 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
          {rows.map(([k, v]) => (
            <div key={k} className="flex gap-4 border-b border-line py-3 text-sm">
              <dt className="w-20 shrink-0 text-subtle">{k}</dt>
              <dd className={v === pending ? "text-subtle" : "font-medium"}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
