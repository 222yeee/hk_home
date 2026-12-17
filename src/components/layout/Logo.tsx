import Link from "next/link";
import { company } from "@/data/site";

/**
 * 임시 워드마크 — 공식 로고(logo.svg) 확보 전까지 사용.
 * 블루 정사각 심볼 + 모서리의 작은 오렌지 표식. 주 브랜드 (주)현경건설 + 작은 보조 표기(철거특공대).
 */
export function Logo({ tone = "dark", onClick }: { tone?: "dark" | "light"; onClick?: () => void }) {
  const light = tone === "light";
  return (
    <Link href="/" onClick={onClick} className="inline-flex items-center gap-3" aria-label={`${company.name} 홈`}>
      <svg viewBox="0 0 32 32" className="size-9 shrink-0" aria-hidden="true">
        <rect width="32" height="32" fill={light ? "#FFFFFF" : "var(--color-primary)"} className="transition-[fill] duration-300" />
        <path d="M8 24V8h4v6h8V8h4v16h-4v-6h-8v6Z" fill={light ? "var(--color-primary)" : "#FFFFFF"} className="transition-[fill] duration-300" />
        <path d="M25 0h7v7Z" fill="var(--color-accent)" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`text-[1.125rem] font-bold tracking-[-0.03em] transition-colors duration-300 ${light ? "text-white" : "text-ink"}`}>
          <span className="mr-0.5 text-[0.8125rem] font-semibold">(주)</span>
          {company.shortName}
        </span>
        <span className={`mt-1.5 text-[0.6875rem] font-medium tracking-[-0.01em] transition-colors duration-300 ${light ? "text-white/60" : "text-muted"}`}>
          {company.subBrandTagline}
        </span>
      </span>
    </Link>
  );
}
