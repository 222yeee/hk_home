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

/** 하위 페이지 공통 상단 — 제목 + 리드 + 와이드 이미지 */
export function PageHero({ eyebrow, title, lead, image, actions, children }: Props) {
  return (
    <section
      className={`relative ${image ? "bg-[linear-gradient(to_bottom,var(--color-surface)_72%,#fff_72%)]" : "bg-surface"}`}
    >
      <div className={`container-site pt-16 md:pt-24 ${image ? "pb-0" : "pb-16 md:pb-24"}`}>
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
          <div className="animate-fade-in">
            <p className="eyebrow mb-5 text-accent">{eyebrow}</p>
            <h1 className="text-display-sm font-bold md:text-display">
              <MultiLine text={title} />
            </h1>
          </div>
          {(lead || actions) && (
            <div className="animate-fade-in lg:pb-2">
              {lead && <div className="text-base leading-relaxed text-muted md:text-lg">{lead}</div>}
              {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
            </div>
          )}
        </div>
        {children}
        {image && (
          <div className="relative mt-12 h-[240px] sm:h-[320px] md:mt-16 md:h-[420px] lg:h-[480px]">
            <SiteImage image={image} sizes="(min-width: 1248px) 1200px, 100vw" priority fill />
          </div>
        )}
      </div>
    </section>
  );
}
