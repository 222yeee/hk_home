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
      <div className="flex items-center gap-4">
        <span className={`text-sm font-semibold tabular-nums ${light ? "text-white/60" : "text-accent"}`}>{String(index + 1).padStart(2, "0")}</span>
        <span className={`h-px w-10 ${light ? "bg-white/30" : "bg-primary/20"}`} aria-hidden />
        <p className={`eyebrow ${light ? "text-white/60" : "text-accent"}`}>{c.disciplineEn}</p>
      </div>
      <p className={`mt-5 text-base font-semibold md:text-lg ${light ? "text-white/85" : "text-ink/75"}`}>{c.discipline}</p>
      <h2 className="mt-3 text-[1.875rem] font-bold leading-[1.25] tracking-[-0.03em] md:text-[2.75rem]">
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

/** 현장 조건 — 항목:설명 정의 목록 */
export function CaseConditions({ c, tone = "dark", className = "" }: { c: PortfolioCase; tone?: Tone; className?: string }) {
  const light = tone === "light";
  return (
    <div className={className}>
      <h3 className={`eyebrow ${light ? "text-white/50" : "text-subtle"}`}>현장 조건</h3>
      <dl className={`mt-4 border-b ${light ? "border-line-dark" : "border-line"}`}>
        {c.conditions.map((x) => (
          <div key={x.title} className={`grid gap-1 border-t py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-4 ${light ? "border-line-dark" : "border-line"}`}>
            <dt className="font-semibold">{x.title}</dt>
            <dd className={light ? "text-white/65" : "text-muted"}>{x.description}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** 적용 기술·투입 장비·고객 유형 + (실제 사례일 때) 수행 정보 */
export function CaseMeta({ c, tone = "dark", className = "" }: { c: PortfolioCase; tone?: Tone; className?: string }) {
  const light = tone === "light";
  const label = light ? "text-white/50" : "text-subtle";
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
      <p className={`eyebrow ${tone === "light" ? "text-white/50" : "text-accent"}`}>RESULT</p>
      <p className="mt-4 text-xl font-bold leading-snug tracking-[-0.02em] md:text-[1.625rem]">{c.outcome}</p>
    </div>
  );
}
