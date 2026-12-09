import type { ImageAsset } from "@/types/content";

/**
 * 이미지 레지스트리 — 모든 이미지의 경로·대체텍스트·출처 유형·교체 여부를 관리한다.
 *
 * 교체 방법
 * 1) 실제 사진(또는 AI 생성 사진)을 public/images/ 아래 targetFile 이름으로 저장
 * 2) 해당 항목의 src를 새 경로로, sourceType을 "real"(또는 "ai")로, needsReplacement를 false로 수정
 * 컴포넌트는 ratio 고정 + object-cover 이므로 레이아웃은 바뀌지 않는다.
 *
 * 현재 src는 scripts/generate-placeholders.mjs 로 만든 임시 SVG다.
 */
const ph = (name: string) => `/images/placeholder/${name}.svg`;

const STYLE =
  "photorealistic industrial site photography, natural daylight, muted desaturated color grade, safe and orderly work zone, workers in proper PPE if visible, no company logos, no readable text, no brand names";

export const images = {
  heroPoster: {
    src: ph("hero-poster"),
    alt: "굴삭기가 콘크리트 건축물을 해체하고 있는 철거 현장 (임시 이미지)",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "hero/hero-poster.webp",
    ratio: "16/9",
    prompt: `Wide 21:9 shot of a large hydraulic excavator demolishing a multi-storey reinforced concrete building, dust lightly in the air, rubble neatly piled, empty negative space on the left third for headline text, ${STYLE}`,
  },
  ctaBackground: {
    src: ph("cta-background"),
    alt: "해 질 무렵 철거 현장의 굴삭기 실루엣 (임시 이미지)",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "common/cta-background.webp",
    ratio: "16/9",
    prompt: `Low-light dusk shot of a demolition site with an excavator silhouette, deep navy sky, calm mood, large dark area for overlay text, ${STYLE}`,
  },
  aboutField: {
    src: ph("about-field"),
    alt: "철골 구조물 해체가 진행 중인 산업 현장 (임시 이미지)",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "about/about-field.webp",
    ratio: "16/9",
    prompt: `Wide shot of a partially dismantled steel-frame industrial building with an excavator working, early morning haze, ${STYLE}`,
  },
  serviceBusiness: {
    src: ph("service-business"),
    alt: "건설 현장에서 굴삭기로 구조물을 해체하는 모습 (임시 이미지)",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "services/service-business.webp",
    ratio: "4/3",
    prompt: `Construction site structural demolition coordinated with ongoing construction work, excavator and safety fencing, ${STYLE}`,
  },
  serviceProperty: {
    src: ph("service-property"),
    alt: "정돈된 상가 내부 철거 현장 (임시 이미지)",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "services/service-property.webp",
    ratio: "4/3",
    prompt: `Clean, well-organized interior strip-out of a small commercial space, exposed ceiling and walls, debris bagged and stacked, soft window light, ${STYLE}`,
  },
  serviceIndustrial: {
    src: ph("service-industrial"),
    alt: "공장 철골 구조물 해체 현장 (임시 이미지)",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "services/service-industrial.webp",
    ratio: "4/3",
    prompt: `Factory steel structure and equipment dismantling, tall steel columns, storage tank in background, excavator with shear attachment, ${STYLE}`,
  },
  technologyCutting: {
    src: ph("technology-cutting"),
    alt: "콘크리트 벽체를 습식 커팅하는 장비 (임시 이미지)",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "technology/technology-cutting.webp",
    ratio: "4/3",
    prompt: `Close-up of a rail-mounted wall saw cutting a thick reinforced concrete wall, water spray cooling the diamond blade, clean straight cut line, ${STYLE}`,
  },
  technologyWireSaw: {
    src: ph("technology-wire-saw"),
    alt: "와이어쏘로 대형 콘크리트 구조물을 절단하는 모습 (임시 이미지)",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "technology/technology-wire-saw.webp",
    ratio: "4/3",
    prompt: `Diamond wire saw machine with pulleys cutting through a massive reinforced concrete block, wire loop visible, ${STYLE}`,
  },
  technologyStructure: {
    src: ph("technology-structure"),
    alt: "굴삭기를 이용한 구조물 단계별 해체 (임시 이미지)",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "technology/technology-structure.webp",
    ratio: "4/3",
    prompt: `Excavator with hydraulic crusher dismantling a concrete structure floor by floor in a controlled manner, ${STYLE}`,
  },
  equipmentExcavator: {
    src: ph("equipment-excavator-01"),
    alt: "철거 현장의 굴삭기 (임시 이미지)",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "equipment/equipment-excavator-01.webp",
    ratio: "4/3",
    prompt: `Side view of a mid-size crawler excavator parked on a cleared demolition site, unbranded, ${STYLE}`,
  },
  equipmentCutter: {
    src: ph("equipment-cutter-01"),
    alt: "콘크리트 커팅 장비 (임시 이미지)",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "equipment/equipment-cutter-01.webp",
    ratio: "4/3",
    prompt: `Concrete wall saw / floor saw equipment set up on site, diamond blade, unbranded, ${STYLE}`,
  },
  equipmentWireSaw: {
    src: ph("equipment-wire-saw-01"),
    alt: "와이어쏘 장비 (임시 이미지)",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "equipment/equipment-wire-saw-01.webp",
    ratio: "4/3",
    prompt: `Hydraulic diamond wire saw unit with guide pulleys on a concrete demolition site, unbranded, ${STYLE}`,
  },
  equipmentTruck: {
    src: ph("equipment-truck-01"),
    alt: "폐기물 운반 차량 (임시 이미지)",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "equipment/equipment-truck-01.webp",
    ratio: "4/3",
    prompt: `Dump truck for construction waste transport parked at a demolition site, covered load, unbranded, no license plate visible, ${STYLE}`,
  },
  licenseRegistration: {
    src: ph("license-registration"),
    alt: "건설업 등록증 샘플 자리표시 이미지 — 실제 등록증 아님",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "license/license-registration.webp",
    ratio: "3/4",
    isDocumentSample: true,
  },
  licenseBooklet: {
    src: ph("license-booklet"),
    alt: "면허 수첩 샘플 자리표시 이미지 — 실제 면허 수첩 아님",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "license/license-booklet.webp",
    ratio: "3/4",
    isDocumentSample: true,
  },
} satisfies Record<string, ImageAsset>;

/** 시공 사례 예시 이미지 (전후 비교 동일 구도) */
export function projectImage(id: string, stage: "before" | "after", subject: string): ImageAsset {
  return {
    src: ph(`project-${id}-${stage}`),
    alt: `${subject} ${stage === "before" ? "시공 전" : "시공 후"} 예시 (임시 이미지)`,
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: `projects/project-${id}-${stage}.webp`,
    ratio: "3/2",
    prompt: `${subject}, ${stage === "before" ? "before demolition" : "after demolition, cleared and tidy"}, same camera position for before/after pair, ${STYLE}`,
  };
}

/** HOME-02 메인 영상 — 영상 확보 전 src=null, 포스터 이미지로 대체 (public/videos/hero-demolition.mp4) */
export const heroVideo: { src: string | null; poster: ImageAsset } = {
  src: null,
  poster: images.heroPoster,
};
