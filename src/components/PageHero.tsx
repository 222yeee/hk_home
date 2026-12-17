import type { ReactNode } from "react";
import type { ImageAsset } from "@/types/content";
import { MultiLine } from "./ui/SectionHeading";
import { SiteImage } from "./ui/SiteImage";

interface Props {
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  image?: ImageAsset;
  actions?: ReactNode;
  children?: ReactNode;
}

/**
 * 하위 페이지 공통 상단 — 흰 바탕 위 큰 제목과 설명을 좌우로 나누고,
 * 그 아래 콘텐츠 폭의 낮은 현장 사진으로 페이지의 성격을 보여준다(화면을 압도하지 않는 높이).
 */
export function PageHero({ eyebrow, title, lead, image, actions, children }: Props) {
  return (
    <section className="bg-white">
      <div className={`container-site pt-14 md:pt-20 ${image ? "pb-10 md:pb-14" : "pb-12 md:pb-16"}`}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="animate-fade-in lg:col-span-7">
            <p className="eyebrow text-mid">{eyebrow}</p>
            <h1 className="mt-6 text-display-sm font-bold md:text-[3.25rem] md:leading-[1.2]">
              <MultiLine text={title} />
            </h1>
          </div>
          {(lead || actions) && (
            <div className="animate-fade-in lg:col-span-5 lg:pb-2">
              {lead && <div className="text-base leading-[1.85] text-muted md:text-[1.0625rem]">{lead}</div>}
              {actions && <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">{actions}</div>}
            </div>
          )}
        </div>
        {children}
      </div>
      {image && (
        <div className="container-site">
          <div className="h-[200px] sm:h-[260px] md:h-[320px] lg:h-[360px]">
            <SiteImage image={image} sizes="(min-width: 1288px) 1240px, 100vw" priority fill badgePosition="top-right" />
          </div>
        </div>
      )}
    </section>
  );
}
