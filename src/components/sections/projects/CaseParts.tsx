import { MultiLine } from "@/components/ui/SectionHeading";
import { customerLabel } from "@/data/customers";
import { isPreviewMode } from "@/lib/site-mode";
import type { PortfolioCase } from "@/types/content";

type Tone = "light" | "dark";

/** 사례 머리 — 번호·공종·제목·요약. 레이아웃별로 배치만 달라진다 */
export function CaseHeader({ c, index, tone = "dark", className = "" }: { c: PortfolioCase; index: number; tone?: Tone; className?: string }) {
  const light = tone === "light";
  return (
    <header className={className}>
      <p className={`flex items-center gap-4 text-sm font-semibold ${light ? "text-sky" : "text-mid"}`}>
        <span className="label">사례 {String(index + 1).padStart(2, "0")}</span>
        <span className={`h-px w-6 ${light ? "bg-white/40" : "bg-ink/30"}`} aria-hidden />
        {c.discipline}
      </p>
      <h2 className="mt-6 text-balance text-[1.875rem] font-bold leading-[1.25] tracking-[-0.04em] md:text-[2.75rem]">
        <MultiLine text={c.title} />
      </h2>
      <ExampleLabel c={c} tone={tone} className="mt-5" />
    </header>
  );
}

export function ExampleLabel({ c, tone = "dark", className = "" }: { c: PortfolioCase; tone?: Tone; className?: string }) {
  if (!isPreviewMode || c.verified) return null;
  return (
    <p className={`inline-flex items-center gap-2 text-xs font-medium ${tone === "light" ? "text-[#e2c48f]" : "text-notice"} ${className}`}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {c.note ?? "공종 예시 — 실제 시공 사례 아님"}
    </p>
  );
}

/**
 * 사례 개요 — 고객이 역량을 판단하는 순서대로: 핵심 과제 → 공사 규모 → 현장 특수성.
 * 공사 규모는 확인된 자료(record.scale)만 표시하고, 없으면 미리보기에서만 자리 안내를 보인다.
 */
export function CaseConditions({ c, tone = "dark", className = "" }: { c: PortfolioCase; tone?: Tone; className?: string }) {
  const light = tone === "light";
  const row = `grid gap-1 border-t py-4 sm:grid-cols-[7rem_1fr] sm:gap-5 ${light ? "border-line-dark" : "border-line"}`;
  const key = `text-sm font-semibold ${light ? "text-white/55" : "text-subtle"}`;
  return (
    <div className={className}>
      <p className={`text-sm font-semibold ${light ? "text-sky" : "text-mid"}`}>핵심 과제</p>
      <p className="mt-2 text-lg font-bold leading-snug tracking-[-0.02em] md:text-xl">{c.difficulty}</p>
      <dl className={`mt-6 border-b border-t ${light ? "border-line-dark border-t-white/40" : "border-line border-t-ink"}`}>
        {(c.record.scale || isPreviewMode) && (
          <div className={`${row} first:border-t-0`}>
            <dt className={key}>공사 규모</dt>
            <dd className={c.record.scale ? "" : `text-sm ${light ? "text-white/45" : "text-subtle"}`}>
              {c.record.scale ?? "실제 자료 확인 후 기재 (연면적·층수 등)"}
            </dd>
          </div>
        )}
        {c.conditions.map((x) => (
          <div key={x.title} className={`${row} first:border-t-0`}>
            <dt className={key}>{x.title}</dt>
            <dd className={light ? "text-white/75" : "text-ink/80"}>{x.description}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** 적용 기술·투입 장비·고객 유형 + (실제 사례일 때) 수행 정보 */
export function CaseMeta({ c, tone = "dark", className = "" }: { c: PortfolioCase; tone?: Tone; className?: string }) {
  const light = tone === "light";
  const label = `text-xs font-semibold ${light ? "text-white/50" : "text-subtle"}`;
  const rec = c.record;
  const recordRows = (
    [
      ["수행 주체", rec.performer],
      ["참여 형태", rec.participation],
      ["지역", rec.region],
      ["기간", rec.period],
    ] as const
  ).filter(([, v]) => v);

  return (
    <dl className={`grid gap-x-10 gap-y-6 text-sm sm:grid-cols-3 ${className}`}>
      <div>
        <dt className={label}>적용 기술</dt>
        <dd className="mt-2 font-medium leading-relaxed">{c.techniques.join(" · ")}</dd>
      </div>
      <div>
        <dt className={label}>투입 장비</dt>
        <dd className="mt-2 font-medium leading-relaxed">{c.equipment.join(" · ")}</dd>
      </div>
      <div>
        <dt className={label}>대상 고객</dt>
        <dd className="mt-2 font-medium leading-relaxed">{c.customers.map((k) => customerLabel[k]).join(" · ")}</dd>
      </div>
      {recordRows.map(([k, v]) => (
        <div key={k}>
          <dt className={label}>{k}</dt>
          <dd className="mt-2 font-medium">{v}</dd>
        </div>
      ))}
      {recordRows.length === 0 && isPreviewMode && (
        <div className="sm:col-span-3">
          <dt className="sr-only">수행 정보</dt>
          <dd className={`text-xs ${label}`}>수행 주체·참여 형태·지역·기간은 실제 사례 확인 후, 공개 승인된 범위만 표기합니다.</dd>
        </div>
      )}
    </dl>
  );
}

/** 결과 문장 — 큰 인용형 타이포그래피 */
export function CaseOutcome({ c, tone = "dark", className = "" }: { c: PortfolioCase; tone?: Tone; className?: string }) {
  return (
    <div className={className}>
      <p className={`eyebrow ${tone === "light" ? "text-sky" : "text-mid"}`}>시공 결과</p>
      <p className="mt-5 text-[1.375rem] font-bold leading-snug tracking-[-0.035em] md:text-[1.875rem]">{c.outcome}</p>
    </div>
  );
}
