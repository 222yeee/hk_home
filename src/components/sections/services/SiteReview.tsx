"use client";

import { useState } from "react";
import { SiteImage } from "@/components/ui/SiteImage";
import { images } from "@/data/images";

const conditions = [
  { title: "기존 구조물 보존", note: "계속 사용할 기둥과 벽체를 도면에 표시하고, 맞닿은 구간의 정밀 절단 범위를 검토합니다.", image: images.cuttingDetail },
  { title: "대형 콘크리트 구조물", note: "구조물 두께와 반출 가능한 크기를 기준으로 기계식 해체와 와이어쏘 절단을 비교합니다.", image: images.structurePreview },
  { title: "장비 진입 제한", note: "출입구 높이와 통로 폭, 회전 공간에 맞춰 장비 규격과 반입 경로를 정합니다.", image: images.equipmentExcavator },
  { title: "인접 건물과 보행로", note: "이웃 건물과 보행로의 위치를 확인하고 보호 시설과 분진 관리 계획을 협의합니다.", image: images.teaserLarge },
  { title: "여러 공종의 동시 진행", note: "공정표에서 작업 구역이 겹치는 시간을 확인해 장비 투입과 폐기물 반출 일정을 조율합니다.", image: images.brandPlanning },
];

const points = [
  { title: "철골 구조와 보존 범위", note: "남길 기둥과 보, 해체 대상이 연결된 지점을 도면과 현장에서 대조합니다.", x: 36, y: 13 },
  { title: "인접 생산 구역", note: "작업 구역과 생산 구역을 분리할 수 있는지 확인하고 가동 일정에 맞춰 작업 시간을 협의합니다.", x: 16, y: 52 },
  { title: "장비 작업 공간", note: "철골 사이의 유효 폭과 장비의 작업 반경을 확인해 투입 가능한 장비를 검토합니다.", x: 49, y: 69 },
  { title: "반출 동선", note: "생산 차량과 폐기물 운반 차량의 동선이 겹치는 구간을 찾아 반출 시간을 조정합니다.", x: 78, y: 82 },
];

export function SiteReview({ industrial }: { industrial: boolean }) {
  const [active, select] = useState(0);
  const items = industrial ? points : conditions;
  return (
    <section id="review" className="bg-primary-ink py-16 text-white md:py-24">
      <div className="container-site">
        <p className="eyebrow text-sky">{industrial ? "산업시설 현장 검토" : "고난도 철거 대응"}</p>
        <h2 className="mt-5 text-heading-sm font-bold md:text-heading">
          {industrial ? "생산 환경까지 고려하는 철거 계획" : "현장 조건에 따라 달라지는 해체 방법"}
        </h2>
        <div className="mt-10 grid items-center gap-7 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="relative">
            <SiteImage image={industrial ? images.expertiseIndustrial : conditions[active].image} sizes="(min-width:1024px) 55vw, 100vw" aspectClassName="aspect-[4/3]" />
            {industrial && points.map((p, i) => (
              <button key={p.title} type="button" aria-label={p.title} aria-pressed={active === i}
                onClick={() => select(i)} style={{ left: p.x + "%", top: p.y + "%" }}
                className="absolute size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border-2 border-white bg-primary-ink font-bold shadow-lg aria-pressed:bg-primary aria-pressed:ring-8 aria-pressed:ring-white/30">
                {i + 1}
              </button>
            ))}
          </div>
          <div className="border-t border-white/30">
            {items.map((item, i) => (
              <div key={item.title} className="border-b border-white/25">
                <button type="button" aria-expanded={active === i} onClick={() => select(i)}
                  className="flex w-full cursor-pointer items-center gap-4 py-5 text-left text-lg font-bold text-white/70 hover:text-white aria-expanded:text-white md:text-xl">
                  <span className="label text-sky">0{i + 1}</span>{item.title}
                  <span aria-hidden className="ml-auto">{active === i ? "●" : "＋"}</span>
                </button>
                {active === i && <p className="pb-6 leading-7 text-white/80">{item.note}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Comparison() {
  const [split, setSplit] = useState(50);
  return (
    <section className="bg-surface py-16 md:py-24">
      <div className="container-site">
        <p className="eyebrow text-mid">철거 전후 비교</p>
        <h2 className="mt-4 text-heading-sm font-bold md:text-heading">건물 철거부터 부지 정리까지</h2>
        <p className="mt-4 text-muted">슬라이더를 좌우로 움직여 보세요. 실제 시공 사진이 아닌 AI 생성 예시입니다.</p>
        <div className="relative mt-8 aspect-[3/2] overflow-hidden md:aspect-[2/1]">
          <SiteImage image={images.c4After} sizes="100vw" fill hideBadge />
          <div className="absolute inset-0" style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}>
            <SiteImage image={images.c4Before} sizes="100vw" fill hideBadge />
          </div>
          <div className="absolute inset-x-4 top-4 flex justify-between text-sm font-bold text-white">
            <span className="bg-primary-ink/85 px-3 py-2">철거 전</span>
            <span className="bg-primary-ink/85 px-3 py-2">정리 후</span>
          </div>
          <div className="absolute inset-y-0 w-0.5 bg-white" style={{ left: split + "%" }}>
            <span className="absolute top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-2xl text-white shadow-lg">↔</span>
          </div>
          <input type="range" min="0" max="100" value={split} aria-label="철거 전 이미지 표시 비율" aria-valuetext={split + "%"}
            onChange={e => setSplit(e.target.valueAsNumber)}
            className="absolute inset-0 h-full w-full cursor-ew-resize accent-primary opacity-0 focus-visible:opacity-100" />
        </div>
      </div>
    </section>
  );
}
