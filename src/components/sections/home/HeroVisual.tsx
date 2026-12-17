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
 * HOME-02 메인 비주얼 배경 — 전면 사진 장면 전환
 * - 영상(video)이 있으면 영상 재생, 없으면 장면 전환 비주얼
 * - 장면: 천천히 확대·이동(Ken Burns) + 교차 전환, 스크롤 패럴랙스
 * - 하단 왼쪽의 장면 색인(번호·이름·진행선)과 일시정지 (WCAG 2.2.2)
 * - prefers-reduced-motion이면 자동 전환·움직임 없음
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

  useEffect(() => {
    if (reduced) return;
    const el = layerRef.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        el.style.transform = `translate3d(0, ${y * 0.2}px, 0)`;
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
      <div className="img-grade absolute inset-0 -z-20 overflow-hidden" aria-hidden>
        <div ref={layerRef} className="absolute inset-x-0 -top-[6%] h-[112%] will-change-transform">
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

      {/* 장면 색인 */}
      {!video && slides.length > 1 && (
        <div className="absolute inset-x-0 bottom-0 z-10">
          <div className="container-site flex items-center gap-6 pb-8 md:pb-10">
            <p className="sr-only" aria-live="polite">
              현재 장면 {index + 1} / {slides.length}: {current.label}
            </p>
            <ol className="flex flex-1 gap-2 md:max-w-xl md:gap-3">
              {slides.map((s, i) => {
                const active = i === index;
                return (
                  <li key={s.label} className="flex-1">
                    <button
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`${i + 1}번 장면: ${s.label}`}
                      aria-current={active ? "true" : undefined}
                      className="group block w-full text-left"
                    >
                      <span className="relative block h-[2px] overflow-hidden bg-white/25">
                        <span
                          key={`${index}-${paused}-${reduced}`}
                          className={`absolute inset-y-0 left-0 bg-white ${
                            active ? (playing ? "hero-progress" : "w-full") : "w-0"
                          }`}
                          style={active && playing ? { animationDuration: `${DURATION}ms` } : undefined}
                        />
                      </span>
                      <span
                        className={`mt-3 hidden items-baseline gap-2 text-[0.8125rem] transition-colors duration-300 md:flex ${
                          active ? "text-white" : "text-white/50 group-hover:text-white/80"
                        }`}
                      >
                        <span className="label">{String(i + 1).padStart(2, "0")}</span>
                        <span className="truncate font-medium">{s.label}</span>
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
                className="grid size-10 shrink-0 place-items-center border border-white/30 text-white transition-colors duration-200 hover:border-white md:self-start md:-mt-3"
                aria-label={paused ? "장면 전환 재생" : "장면 전환 일시정지"}
              >
                <Icon name={paused ? "play" : "pause"} className="size-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {isAi && (
        <span className="pointer-events-none absolute right-4 top-[calc(var(--header-h)+0.75rem)] z-10 text-[0.625rem] tracking-wide text-white/55 md:right-6">
          AI 생성 예시 이미지
        </span>
      )}
    </>
  );
}
