import { isPreviewMode } from "@/lib/site-mode";

/** 미리보기 모드 표시 — 공개 모드(NEXT_PUBLIC_SITE_MODE=public)에서는 렌더링되지 않음 */
export function PreviewBadge() {
  if (!isPreviewMode) return null;
  return (
    <div className="pointer-events-none fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] left-3 lg:bottom-3 z-[60] bg-notice px-2.5 py-1.5 text-[0.6875rem] font-semibold tracking-wide text-white shadow-sm">
      PREVIEW · 예시 콘텐츠 포함
    </div>
  );
}
