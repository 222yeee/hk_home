"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { ImageAsset } from "@/types/content";

const DURATION = 7000;

interface Props {
  slides: { image: ImageAsset; label: string }[];
  video: string | null;
}

/**
 * HOME-02 메인 비주얼 배경
 * - 영상(video)이 있으면 영상 재생, 없으면 장면 전환 비주얼
 * - 장면: 천천히 확대·이동(Ken Burns) + 교차 전환, 스크롤 패럴랙스
 * - 자동 전환은 일시정지 가능(WCAG 2.2.2), prefers-reduced-motion이면 자동 전환·움직임 없음
 */
export function HeroVisual({ slides, video }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const playing = !paused && !reduced && !video && slides.length > 1;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), DURATION);
    return () => window.clearTimeout(id);
  }, [playing, index, slides.length]);

  // 스크롤 패럴랙스 — 히어로가 화면에 있는 동안만 계산
  useEffect(() => {
    if (reduced) return;
    const el = layerRef.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        el.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      el.style.transform = "";
    };
  }, [reduced]);

  const current = slides[index];
  const isAi = !video && current?.image.sourceType !== "real";

  return (
    <>
      <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden>
        <div ref={layerRef} className="absolute -inset-x-0 -top-[6%] h-[112%] will-change-transform">
          {video ? (
            <video
              className="h-full w-full object-cover"
              src={video}
              poster={slides[0]?.image.src}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          ) : (
            slides.map((s, i) => (
              <div
                key={s.image.src}
                className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${i === index ? "opacity-100" : "opacity-0"}`}
              >
                <Image
                  src={s.image.src}
                  alt=""
                  fill
                  sizes="100vw"
                  priority={i === 0}
                  className={`object-cover ${i === index && !reduced ? (i % 2 === 0 ? "hero-drift-a" : "hero-drift-b") : ""}`}
                  style={{ objectPosition: s.image.position }}
                />
              </div>
            ))
          )}
        </div>
      </div>

      {/* 장면 인덱스 */}
      {!video && slides.length > 1 && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-full">
          <div className="container-site relative h-full">
            <div className="pointer-events-auto absolute right-5 top-6 flex items-center gap-3 md:right-6 lg:top-1/2 lg:-translate-y-1/2 lg:flex-col lg:items-end lg:gap-5">
              <p className="sr-only" aria-live="polite">
                현재 장면 {index + 1} / {slides.length}: {current.label}
              </p>
              <ol className="flex gap-1.5 lg:flex-col lg:gap-4">
                {slides.map((s, i) => {
                  const active = i === index;
                  return (
                    <li key={s.label}>
                      <button
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`${i + 1}번 장면: ${s.label}`}
                        aria-current={active ? "true" : undefined}
                        className="group flex items-center gap-3 py-2 text-right lg:py-0"
                      >
                        <span
                          className={`hidden text-xs font-medium tracking-wide transition-colors duration-300 lg:inline ${
                            active ? "text-white" : "text-white/45 group-hover:text-white/80"
                          }`}
                        >
                          {s.label}
                        </span>
                        <span className="relative block h-0.5 w-7 overflow-hidden bg-white/25 lg:w-12">
                          <span
                            key={`${index}-${paused}-${reduced}`}
                            className={`absolute inset-y-0 left-0 bg-white ${
                              active ? (playing ? "hero-progress" : "w-full") : i < index ? "w-full opacity-40" : "w-0"
                            }`}
                            style={active && playing ? { animationDuration: `${DURATION}ms` } : undefined}
                          />
                        </span>
                        <span className={`hidden w-5 text-xs tabular-nums lg:inline ${active ? "text-white" : "text-white/45"}`}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              {!reduced && (
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="grid size-8 place-items-center text-white/70 transition-colors duration-200 hover:text-white"
                  aria-label={paused ? "장면 전환 재생" : "장면 전환 일시정지"}
                >
                  <Icon name={paused ? "play" : "pause"} className="size-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {isAi && (
        <span className="pointer-events-none absolute bottom-3 right-4 z-10 text-[0.625rem] tracking-wide text-white/45 md:right-6">
          AI 생성 예시 이미지
        </span>
      )}
    </>
  );
}
