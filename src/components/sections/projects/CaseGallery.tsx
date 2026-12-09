"use client";

import { useState } from "react";
import { Dialog } from "@/components/ui/ImageDialog";
import { Icon } from "@/components/ui/Icon";
import { SiteImage } from "@/components/ui/SiteImage";
import type { ImageAsset, PortfolioCase } from "@/types/content";
import { CaseConditions, CaseHeader, CaseMeta, CaseOutcome } from "./CaseParts";

function Thumb({ onOpen, image, sizes, aspect }: { onOpen: () => void; image: ImageAsset; sizes: string; aspect?: string }) {
  return (
    <button type="button" onClick={onOpen} className="group relative block w-full overflow-hidden" aria-label={`이미지 크게 보기: ${image.alt}`}>
      <SiteImage image={image} sizes={sizes} aspectClassName={aspect} imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
      <span className="absolute right-3 top-3 grid size-9 place-items-center bg-white/90 text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        <Icon name="expand" className="size-4" />
      </span>
    </button>
  );
}

/**
 * layout: "gallery" — 모자이크 갤러리 + 확대 보기
 * 크기가 다른 이미지를 엇갈려 배치하고, 이미지를 누르면 크게 넘겨 볼 수 있다.
 */
export function CaseGallery({ c, index }: { c: PortfolioCase; index: number }) {
  const all: ImageAsset[] = [c.cover, ...c.gallery];
  const [open, setOpen] = useState<number | null>(null);
  const [second, third] = c.gallery;

  return (
    <article id={c.id} data-chapter={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-32 py-20 md:py-32">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7" data-reveal>
            <Thumb onOpen={() => setOpen(0)} image={c.cover} sizes="(min-width: 1024px) 700px, 100vw" aspect="aspect-[3/2]" />
          </div>
          <div className="lg:col-span-5 lg:pt-6" data-reveal>
            <div id={`${c.id}-title`}>
              <CaseHeader c={c} index={index} />
            </div>
            <p className="mt-6 leading-relaxed text-muted md:text-[1.0625rem]">{c.summary}</p>
            <div className="mt-8">
              <p className="eyebrow text-subtle">CHALLENGE</p>
              <p className="mt-3 font-semibold leading-relaxed">{c.challenge}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-12 md:gap-8 lg:gap-12">
          {second && (
            <div className="md:col-span-4 md:mt-16" data-reveal>
              <Thumb onOpen={() => setOpen(1)} image={second} sizes="(min-width: 768px) 33vw, 100vw" aspect="aspect-[4/3] md:aspect-[4/5]" />
            </div>
          )}
          {third && (
            <div className="md:col-span-4" data-reveal>
              <Thumb onOpen={() => setOpen(2)} image={third} sizes="(min-width: 768px) 33vw, 100vw" aspect="aspect-[4/3] md:aspect-[4/5]" />
            </div>
          )}
          <ol className="self-end border-b border-line md:col-span-4" data-reveal>
            {c.steps.map((s) => (
              <li key={s.title} className="border-t border-line py-5">
                <p className="text-xs font-semibold tracking-[0.18em] text-accent">{s.label}</p>
                <h3 className="mt-1.5 font-bold">{s.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{s.description}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-16" data-reveal>
          <CaseConditions c={c} className="lg:col-span-5" />
          <div className="space-y-10 lg:col-span-7">
            <CaseOutcome c={c} />
            <CaseMeta c={c} />
          </div>
        </div>
      </div>

      <Dialog open={open !== null} onClose={() => setOpen(null)} label={`${c.discipline} 이미지`} className="[--dialog-w:1100px]">
        {open !== null && (
          <figure className="bg-primary-deep">
            <div key={open} className="animate-image-in">
              <SiteImage image={all[open]} sizes="1100px" aspectClassName={all[open].ratio === "4/5" ? "aspect-[4/5] max-h-[78dvh] mx-auto" : "aspect-[3/2]"} />
            </div>
            <figcaption className="flex items-center justify-between gap-4 bg-white p-4 text-sm text-muted md:px-6">
              <span>{all[open].alt}</span>
              <span className="flex shrink-0 items-center gap-2">
                <span className="tabular-nums">
                  {open + 1} / {all.length}
                </span>
                <button type="button" onClick={() => setOpen((open - 1 + all.length) % all.length)} className="grid size-10 place-items-center hover:bg-surface" aria-label="이전 이미지">
                  <Icon name="arrowLeft" />
                </button>
                <button type="button" onClick={() => setOpen((open + 1) % all.length)} className="grid size-10 place-items-center hover:bg-surface" aria-label="다음 이미지">
                  <Icon name="arrowRight" />
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </Dialog>
    </article>
  );
}
