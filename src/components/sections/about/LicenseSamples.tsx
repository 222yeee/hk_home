"use client";

import { useState } from "react";
import { Dialog } from "@/components/ui/ImageDialog";
import { Icon } from "@/components/ui/Icon";
import { SiteImage } from "@/components/ui/SiteImage";
import type { ImageAsset } from "@/types/content";

/** ABOUT-04 건설업 등록증·면허 수첩 — 세로형 샘플 카드 + 확대 보기 */
export function LicenseSamples({ items }: { items: { title: string; caption: string; image: ImageAsset }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const current = openIndex === null ? null : items[openIndex];

  return (
    <>
      <ul className="grid grid-cols-2 gap-5 md:gap-8">
        {items.map((item, i) => (
          <li key={item.title}>
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              className="group block w-full text-left"
              aria-label={`${item.title} 크게 보기`}
            >
              <span className="relative block">
                <SiteImage image={item.image} sizes="(min-width: 1024px) 260px, 45vw" />
                <span className="absolute right-3 top-3 grid size-9 place-items-center bg-white/90 text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Icon name="expand" className="size-4" />
                </span>
              </span>
              <span className="mt-4 block font-bold">{item.title}</span>
              <span className="mt-1 block text-sm text-muted">{item.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <Dialog open={current !== null} onClose={() => setOpenIndex(null)} label={current?.title ?? "확대 보기"} className="[--dialog-w:560px]">
        {current && (
          <figure>
            <SiteImage image={current.image} sizes="560px" />
            <figcaption className="p-5 text-sm text-muted">
              <strong className="block text-base text-ink">{current.title}</strong>
              {current.caption}
            </figcaption>
          </figure>
        )}
      </Dialog>
    </>
  );
}
