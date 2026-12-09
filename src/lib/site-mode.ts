import type { ImageAsset, Verifiable } from "@/types/content";

/**
 * 사이트 모드
 * - preview(기본): 개발·검수용. 미확인 정보와 예시 콘텐츠를 "공개 전 확인" 표시와 함께 노출.
 * - public: 공개용. verified=false 정보, 문서 샘플, AI 시공 예시를 자동으로 숨김.
 * 설정: 환경변수 NEXT_PUBLIC_SITE_MODE=public (빌드 시점에 결정, 서버·클라이언트 공통)
 */
export const isPublicMode = process.env.NEXT_PUBLIC_SITE_MODE === "public";
export const isPreviewMode = !isPublicMode;

/** 공개 가능한 정보인지 */
export function isVisible(item: Verifiable): boolean {
  return isPreviewMode || item.verified;
}

export function visibleOnly<T extends Verifiable>(items: readonly T[]): T[] {
  return items.filter(isVisible);
}

/** 문서형 샘플 이미지는 공개 모드에서 숨긴다 */
export function isImageVisible(image: ImageAsset): boolean {
  return isPreviewMode || !image.isDocumentSample;
}
