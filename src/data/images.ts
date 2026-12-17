import type { ImageAsset, ImageRatio } from "@/types/content";

/**
 * 이미지 레지스트리 — 사이트의 모든 이미지 경로·대체텍스트·출처 유형을 한곳에서 관리한다.
 *
 * 현재 사진은 화면 디자인에 맞춰 AI로 생성한 "개발·디자인 검수용 예시"다.
 *   - 생성 목록·프롬프트: scripts/ai-images/manifest.json
 *   - 재생성: python scripts/ai-images/generate.py → node scripts/ai-images/optimize.mjs
 *   - AI 이미지는 실제 시공 실적·보유 장비·면허의 증빙이 아니다(화면에 "AI 생성 예시" 배지 표시).
 *
 * 실제 사진으로 교체하는 방법
 *   1) 사진을 public/images/ 아래(권장: targetFile 경로)에 저장
 *   2) 해당 항목의 src를 새 경로로, sourceType을 "real"로, needsReplacement를 false로 수정
 *   3) 필요하면 position(피사체 위치)만 조정 — 컴포넌트는 고정 비율 + object-cover라 레이아웃은 그대로다.
 */
function ai(path: string, alt: string, ratio: ImageRatio, position?: string): ImageAsset {
  return {
    src: `/images/ai/${path}.webp`,
    alt: `${alt} (AI 생성 예시 이미지)`,
    sourceType: "ai",
    needsReplacement: true,
    targetFile: `real/${path}.webp`,
    ratio,
    position,
  };
}

export const images = {
  /* ---------- HOME-02 메인 비주얼 ---------- */
  heroStructure: ai("hero/hero-01-structure", "새벽 도심에서 롱리치 굴삭기가 고층 콘크리트 건물을 상부부터 해체하는 장면", "16/9", "65% 50%"),
  heroSite: ai("hero/hero-02-site", "여러 대의 굴삭기가 노후 공동주택 단지를 동시에 해체하는 대규모 철거 현장", "16/9", "70% 50%"),
  heroFactory: ai("hero/hero-03-factory", "햇빛이 드는 대형 공장 내부에서 굴삭기 커터로 철골 기둥을 해체하는 장면", "16/9", "70% 50%"),
  heroDusk: ai("hero/hero-04-dusk", "해 질 무렵 정리가 끝난 철거 부지와 정돈된 굴삭기", "16/9", "70% 50%"),

  /* ---------- 브랜드 비주얼 (2026-12 전면 리뉴얼) — 정돈된 현장 관리·안전·마무리 ---------- */
  brandOrderly: ai("brand/hero-01-orderly", "골조만 남은 콘크리트 건물 옆에서 굴삭기가 해체하고, 폐기물을 한쪽에 모아 둔 정돈된 철거 현장", "16/9", "40% 50%"),
  brandManagement: ai("brand/hero-02-management", "난간 너머로 넓은 철거 부지를 내려다보며 공정을 확인하는 현장 관리자 두 명의 뒷모습", "16/9", "55% 50%"),
  brandSteel: ai("brand/hero-03-steel", "크레인으로 지붕 철골을 들어 내리며 해체 중인 대형 철골 건물", "16/9", "70% 50%"),
  brandCleared: ai("brand/hero-04-cleared", "철거를 마치고 평탄하게 정리된 도심 부지를 내려다본 항공 사진", "21/9", "50% 55%"),
  brandSafety: ai("brand/safety-briefing", "작업 전 안전모와 안전 조끼를 갖춘 작업자들이 모여 작업 내용을 협의하는 모습", "4/3", "50% 30%"),
  brandPlanning: ai("brand/planning", "현장 작업대에서 도면에 표시하며 해체 계획을 검토하는 현장 관리자", "4/3", "50% 50%"),

  /* ---------- HOME-04 ---------- */
  strengthSiteReview: ai("home/strength-site-review", "비계 위에서 해체 중인 건물을 살피는 현장 관리자의 뒷모습", "4/5", "50% 40%"),

  /* ---------- 고객 유형 (HOME-03 카드 / PG-003 허브 / PG-004~006) ---------- */
  cardBusiness: ai("customers/card-business", "타워크레인이 있는 도심 건설 현장에서 기존 구조물을 부분 해체하는 모습", "4/3"),
  cardProperty: ai("customers/card-property", "철거를 앞두고 비계와 분진망을 설치한 노후 상가 건물", "4/3"),
  cardIndustrial: ai("customers/card-industrial", "공장 내부 철골 트러스를 굴삭기 커터로 해체하는 모습", "4/3"),
  hubBusiness: ai("customers/hub-business", "신축 철근 배근 옆에서 기존 콘크리트 슬래브를 브레이커로 해체하는 모습", "3/2"),
  hubProperty: ai("customers/hub-property", "방진 펜스를 두른 주택가에서 굴삭기로 노후 주택을 해체하는 모습", "3/2"),
  hubIndustrial: ai("customers/hub-industrial", "해체한 철골 트러스와 H빔을 종류별로 정리해 둔 산업시설 부지", "3/2"),
  heroBusiness: ai("customers/hero-business", "재개발 현장의 구역별 부분 해체 작업을 내려다본 항공 사진", "21/9"),
  heroProperty: ai("customers/hero-property", "천장재를 걷어 내고 폐기물을 정리한 상가 내부 철거 현장", "21/9"),
  heroIndustrial: ai("customers/hero-industrial", "철골 구조물과 저장 탱크를 해체 중인 노후 산업 플랜트", "21/9"),
  expertiseBusiness: ai("customers/expertise-business", "해체 순서 도면과 안전모가 놓인 현장 작업대", "4/3"),
  expertiseProperty: ai("customers/expertise-property", "내부 철거 중 설치한 비닐 분진 차단벽과 공기 정화 장비", "4/3"),
  expertiseIndustrial: ai("customers/expertise-industrial", "철골 프레임만 남은 산업시설 내부에서 굴삭기들이 단계적으로 해체 작업을 하는 모습", "4/3"),

  /* ---------- 기술 (HOME-06 미리보기 / PG-008 상세) ---------- */
  structurePreview: ai("technology/structure-a", "굴삭기 크러셔로 콘크리트 건물을 상부층부터 단계 해체하는 모습", "4/3"),
  structureDetail: ai("technology/structure-b", "해체한 콘크리트와 철근을 굴삭기로 분리 선별하는 모습", "4/3"),
  steelPreview: ai("technology/steel-a", "외장재를 걷어 낸 대형 창고의 철골 프레임을 굴삭기 커터로 해체하는 모습", "4/3"),
  steelDetail: ai("technology/steel-b", "산업 플랜트의 고가 배관 브리지와 철골 플랫폼을 굴삭기로 해체하는 모습", "4/3"),
  cuttingPreview: ai("technology/cutting-a", "다이아몬드 블레이드가 물을 분사하며 철근콘크리트를 절단하는 근접 장면", "4/3"),
  cuttingDetail: ai("technology/cutting-b", "두꺼운 콘크리트 벽체에 매끈한 절단면으로 새로 낸 개구부", "4/3"),

  /* ---------- PG-008 장비 ---------- */
  equipmentHero: ai("equipment/equipment-hero", "정리된 부지에 나란히 선 굴삭기와 덤프트럭", "21/9"),
  equipmentExcavator: ai("equipment/excavator", "철거 부지에 정차한 크롤러 굴삭기 측면", "4/3"),
  equipmentCutter: ai("equipment/cutter", "콘크리트 슬래브 위의 습식 플로어 커팅기", "4/3"),
  equipmentTruck: ai("equipment/truck", "적재함을 덮개로 덮은 건설 폐기물 운반 차량", "4/3"),

  /* ---------- PG-002 회사소개 ---------- */
  aboutHero: ai("about/about-hero", "해체 작업을 지켜보는 현장 반장의 뒷모습과 새벽 철거 현장", "21/9", "50% 45%"),
  aboutGear: ai("about/about-gear", "콘크리트 잔해 위에 놓인 낡은 작업 장갑과 안전모", "4/5"),

  /* ---------- 공통 CTA 배경 ---------- */
  ctaDefault: ai("common/cta-default", "어두운 하늘을 배경으로 한 굴삭기 붐 실루엣", "21/9"),
  ctaProjects: ai("common/cta-projects", "투광등 아래에서 굴삭기 두 대가 콘크리트 건물을 해체하는 야간 철거 현장", "21/9"),

  /* ---------- ABOUT-04 문서형 샘플 (실제 증명서 아님 · scripts/ai-images/optimize.mjs 에서 코드로 그림) ---------- */
  licenseRegistration: {
    src: "/images/ai/license/license-registration.webp",
    alt: "건설업 등록증 SAMPLE 예시 이미지 — 실제 등록증 아님",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "real/license/license-registration.webp",
    ratio: "3/4",
    isDocumentSample: true,
  },
  licenseBooklet: {
    src: "/images/ai/license/license-booklet.webp",
    alt: "건설업 면허 수첩 SAMPLE 예시 이미지 — 실제 면허 수첩 아님",
    sourceType: "placeholder",
    needsReplacement: true,
    targetFile: "real/license/license-booklet.webp",
    ratio: "3/4",
    isDocumentSample: true,
  },

  /* ---------- PG-007 시공실적 포트폴리오 ---------- */
  portfolioHero: ai("portfolio/portfolio-hero", "층별 슬래브와 기둥 단면이 드러난 해체 중 콘크리트 건물", "16/9"),
  c0Cover: ai("portfolio/c0-cover", "비계와 분진망으로 감싼 10층 규모 콘크리트 건물을 상부층부터 해체하는 모습", "16/9"),
  c0Step1: ai("portfolio/c0-step1", "해체 전 건물 외곽에 비계와 분진망을 설치하는 작업자들", "4/5"),
  c0Step2: ai("portfolio/c0-step2", "건물 옥상 슬래브에 올린 소형 굴삭기가 상부층을 해체하는 모습", "4/5"),
  c0Step3: ai("portfolio/c0-step3", "살수로 분진을 억제하며 해체 잔재를 정리하는 굴삭기", "4/5"),
  c1Cover: ai("portfolio/c1-cover", "콘크리트 슬래브에 커팅으로 정확하게 낸 사각 개구부", "16/9"),
  c2Cover: ai("portfolio/c2-cover", "지붕을 걷어 낸 공장 철골 프레임을 굴삭기 커터로 해체하는 모습", "4/5"),
  c2Detail: ai("portfolio/c2-detail", "굴삭기 유압 커터가 H빔 기둥을 절단하는 근접 장면", "3/2"),
  c2Wide: ai("portfolio/c2-wide", "철골 공장 해체 후 고철을 분류해 둔 부지 항공 사진", "21/9"),
  c3Block: ai("portfolio/c3-block", "매끈한 절단면이 드러난 콘크리트 블록 적재", "1/1"),
  c4Before: ai("portfolio/c4-before", "가설 펜스와 분진망을 설치한 노후 3층 건물 — 해체 전", "3/2"),
  c4During: ai("portfolio/c4-during", "굴삭기로 상부층부터 해체 중인 노후 건물 — 해체 중", "3/2"),
  c4After: ai("portfolio/c4-after", "철거와 부지 정리를 마친 빈 대지 — 정리 완료", "3/2"),
  c5A: ai("portfolio/c5-a", "내부 철거를 마치고 골조만 남긴 상가 공간", "3/2"),
  c5B: ai("portfolio/c5-b", "천장 마감재와 M바를 철거하는 작업자", "4/5"),
  c5C: ai("portfolio/c5-c", "목재·석고보드·금속으로 분리 포장한 철거 폐기물", "4/5"),
  teaserLarge: ai("portfolio/teaser-0", "분진망을 두르고 상부층 해체가 진행 중인 중층 콘크리트 건물", "3/2"),
  teaserPartial: ai("portfolio/teaser-1", "매끈하게 절단된 콘크리트 슬래브 단부", "3/2"),
  teaserSteel: ai("portfolio/teaser-2", "노을을 배경으로 해체 중인 철골 구조물 실루엣", "3/2"),
  teaserBuilding: ai("portfolio/teaser-4", "주택가에서 살수하며 저층 건물을 해체하는 굴삭기", "3/2"),
  teaserInterior: ai("portfolio/teaser-5", "철거 후 골조가 드러난 넓은 상가 내부", "3/2"),
} satisfies Record<string, ImageAsset>;

/**
 * ABOUT-02 대표 사진 — 실제 사진 확보 전까지 null.
 * 교체: public/images/real/about/ceo.webp 저장 후 아래처럼 입력 (세로 4:5 권장)
 *   { src: "/images/real/about/ceo.webp", alt: "(주)현경건설 대표", sourceType: "real",
 *     needsReplacement: false, targetFile: "real/about/ceo.webp", ratio: "4/5" }
 * null인 동안 미리보기 모드에서만 사진 자리가 표시되고, 공개 모드에서는 영역 자체가 나타나지 않는다.
 */
export const ceoPortrait: ImageAsset | null = null;

/**
 * HOME-02 메인 비주얼
 * - video: 실제 현장 영상 확보 시 경로 입력(예: /videos/hero.mp4). 입력되면 영상이 우선 재생된다.
 * - slides: 영상이 없을 때의 장면 전환 비주얼(천천히 확대되며 교차 전환 + 스크롤 패럴랙스).
 */
export const heroVisual: { video: string | null; slides: { image: ImageAsset; label: string }[] } = {
  video: null,
  slides: [
    { image: images.brandOrderly, label: "건축물 해체" },
    { image: images.brandSteel, label: "산업시설 해체" },
    { image: images.brandManagement, label: "현장 관리" },
    { image: images.heroSite, label: "대규모 단지 철거" },
  ],
};
