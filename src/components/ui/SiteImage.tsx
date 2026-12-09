import Image from "next/image";
import type { ImageAsset } from "@/types/content";

const ratioClass: Record<ImageAsset["ratio"], string> = {
  "16/9": "aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "3/4": "aspect-[3/4]",
};

const sourceLabel: Record<ImageAsset["sourceType"], string | null> = {
  real: null,
  ai: "AI 생성 예시 이미지",
  placeholder: "임시 이미지",
};

interface Props {
  image: ImageAsset;
  /** next/image sizes */
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** 고정 비율 대신 부모 크기를 채움 */
  fill?: boolean;
  /** 예시 이미지 표시 배지 숨김 (배경 이미지 등) */
  hideBadge?: boolean;
  badgePosition?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

/**
 * 모든 이미지 영역의 공통 컴포넌트.
 * 비율 고정 + object-cover로 실제 사진 교체 시 레이아웃이 바뀌지 않는다.
 * 실제 사진(real)이 아니면 작은 배지로 예시임을 표시한다.
 */
export function SiteImage({
  image,
  sizes,
  priority,
  className = "",
  imgClassName = "",
  fill,
  hideBadge,
  badgePosition = "bottom-left",
}: Props) {
  const label = image.isDocumentSample ? "SAMPLE · 교체 예정" : sourceLabel[image.sourceType];
  const pos = {
    "top-left": "left-3 top-3",
    "top-right": "right-3 top-3",
    "bottom-left": "left-3 bottom-3",
    "bottom-right": "right-3 bottom-3",
  }[badgePosition];

  return (
    <div className={`relative overflow-hidden bg-surface-strong ${fill ? "h-full w-full" : ratioClass[image.ratio]} ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${imgClassName}`}
      />
      {label && !hideBadge && (
        <span
          className={`pointer-events-none absolute ${pos} bg-primary-deep/70 px-2 py-1 text-[0.6875rem] font-medium tracking-wide text-white/90 backdrop-blur-sm`}
        >
          {label}
        </span>
      )}
    </div>
  );
}
