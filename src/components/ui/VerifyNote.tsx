import { isPreviewMode } from "@/lib/site-mode";
import type { Verifiable } from "@/types/content";

/**
 * 미리보기 모드에서만 보이는 "공개 전 확인" 표시.
 * 공개 모드에서는 verified=false 항목 자체가 숨겨지므로 렌더링되지 않는다.
 */
export function VerifyNote({ item, tone = "dark", className = "" }: { item: Verifiable; tone?: "dark" | "light"; className?: string }) {
  if (!isPreviewMode || item.verified) return null;
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[0.6875rem] font-medium leading-tight ${
        tone === "light" ? "text-amber-200/90" : "text-notice"
      } ${className}`}
      title={item.note}
    >
      <span className={`size-1.5 shrink-0 rounded-full ${tone === "light" ? "bg-amber-200/90" : "bg-notice"}`} aria-hidden />
      공개 전 확인{item.note ? ` · ${item.note}` : ""}
    </span>
  );
}
