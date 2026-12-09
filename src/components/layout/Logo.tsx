import Link from "next/link";
import { company } from "@/data/site";

/**
 * 임시 워드마크 — 공식 로고(logo.svg) 확보 전까지 사용.
 * 주 브랜드 (주)현경건설 + 작은 보조 표기(철거특공대). 두 브랜드가 동등해 보이지 않게 위계를 둔다.
 */
export function Logo({ tone = "dark", onClick }: { tone?: "dark" | "light"; onClick?: () => void }) {
  const light = tone === "light";
  return (
    <Link href="/" onClick={onClick} className="group inline-flex items-center gap-3" aria-label={`${company.name} 홈`}>
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" fill={light ? "#FFFFFF" : "#172B3A"} />
        <path d="M8 24V8h4v6h8V8h4v16h-4v-6h-8v6Z" fill={light ? "#172B3A" : "#FFFFFF"} />
        <path d="M24 0h8v8Z" fill="#456B60" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`text-[1.0625rem] font-bold tracking-[-0.02em] ${light ? "text-white" : "text-ink"}`}>
          <span className="mr-0.5 text-[0.8125rem] font-semibold">(주)</span>
          {company.shortName}
        </span>
        <span className={`mt-1 text-[0.6875rem] font-medium tracking-[-0.01em] ${light ? "text-white/55" : "text-muted"}`}>
          {company.subBrandTagline}
        </span>
      </span>
    </Link>
  );
}
