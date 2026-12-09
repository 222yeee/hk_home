import type { ProcessStep } from "@/types/content";

/** 시공 과정 — 가로 타임라인(PC) / 세로 타임라인(모바일) */
export function ProcessSteps({ steps, tone = "dark" }: { steps: ProcessStep[]; tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <div>
      <ol className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li
            key={s.title}
            data-reveal
            className={`relative border-l py-6 pl-6 pr-4 lg:border-l-0 lg:border-t lg:pl-0 lg:pr-8 lg:pt-8 ${light ? "border-line-dark" : "border-line"}`}
          >
            <span
              className={`absolute -left-[5px] top-7 size-2.5 rounded-full lg:-top-[5px] lg:left-0 ${s.conditional ? (light ? "border border-white/60 bg-primary" : "border border-accent bg-white") : "bg-accent"}`}
              aria-hidden
            />
            <p className={`text-sm font-semibold tabular-nums ${light ? "text-white/50" : "text-subtle"}`}>STEP {String(i + 1).padStart(2, "0")}</p>
            <h3 className={`mt-2 text-lg font-bold ${light ? "text-white" : "text-ink"}`}>
              {s.title}
              {s.conditional && (
                <span className={`ml-2 align-middle text-xs font-medium ${light ? "text-white/55" : "text-accent"}`}>필요 시</span>
              )}
            </h3>
            <p className={`mt-2 text-[0.9375rem] leading-relaxed ${light ? "text-white/65" : "text-muted"}`}>{s.description}</p>
          </li>
        ))}
      </ol>
      <p className={`mt-6 text-sm ${light ? "text-white/50" : "text-subtle"}`}>
        ‘필요 시’ 단계는 현장 규모·구조·철거 범위와 법적 요건에 따라 진행하며, 대상이 아닌 현장은 생략됩니다.
      </p>
    </div>
  );
}
