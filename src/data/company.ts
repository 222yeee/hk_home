import type { HistoryItem } from "@/types/content";
import { company } from "./site";

/**
 * 브랜드 메시지 (2026-12 재정립) — "철거 안내"가 아니라 "왜 현경건설인가"를 설득한다.
 * 최상급·근거 없는 수치 표현 금지. 경쟁력 서술은 2026-12 사용자 제공 내용(현장 경험·인력/장비 구성·
 * 효율적 운영·투명한 견적·마무리 책임·소개와 재의뢰·협력 현장에서의 평가)에 근거한다.
 */
export const brand = {
  hero: {
    eyebrow: "종합 철거 전문기업 현경건설",
    title: "철거의 난이도가 높아질수록\n기술의 차이가 드러납니다.",
    lead: `${company.experience}의 현장 경험과 전문 장비를 바탕으로\n건축물부터 대형 구조물, 산업시설까지 해체합니다.`,
  },
  strengths: [
    { title: "25년 이상의 현장 경험", description: "건설사 협력 현장에서 쌓은 경험으로 앞뒤 공정에 맞춰 철거 일정을 계획합니다." },
    { title: "고난도 해체 기술력", description: "대형 철골 구조물 해체부터 기존 설비를 보존하는 정밀 절단까지 수행합니다." },
    { title: "자체 운용 장비", description: "진입로 폭과 작업 공간에 맞춰 굴삭기와 전문 절단 장비를 구성합니다." },
    { title: "철거 전 과정 관리", description: "현장 조사와 행정 절차 지원부터 시공, 폐기물 처리와 부지 정리까지 관리합니다." },
  ],
  proof: {
    title: "복잡한 구조, 제한된 환경.\n기술력이 필요한 순간입니다.",
    description: "옆 건물과 맞닿은 벽체, 가동 설비 옆의 콘크리트 기초. 남겨야 할 구조물과 작업 공간을 확인해 해체 범위와 공법을 정합니다.",
  },
};

/** 면허 — 건설업 등록증 확인 전에는 미리보기에서만 표시 */
export const license = {
  title: "철거·해체 전문건설업 면허",
  verified: false,
  note: "건설업 등록증 확인 후 공식 업종명으로 공개",
};

/** ABOUT-03 연혁 — 사업자등록증 기준 날짜만 verified */
export const history: HistoryItem[] = [
  {
    date: null,
    title: "철거 현장 경험의 시작",
    description: "건설사 협력 현장에서 철거·해체 경험을 쌓기 시작. 이후 25년 이상 철거 현장 경험을 쌓아 왔습니다.",
    verified: false,
    note: "경력 시작 연도 확인 필요",
  },
  {
    date: company.subBrandOpened,
    title: "철거특공대 개업",
    description: "철거 전문 개인사업자 철거특공대 개업.",
    verified: true,
  },
  {
    date: company.corporationOpened,
    title: "(주)현경건설 법인 개업",
    description: "철거·해체 전문 법인 설립.",
    verified: true,
  },
  {
    date: null,
    title: "철거·해체 전문건설업 면허 취득",
    description: "대규모 공사 수행 기반 강화.",
    verified: false,
    note: "건설업 등록증으로 공식 업종명·등록일 확인 필요",
  },
  {
    date: "현재",
    title: "종합 철거 시공",
    description: "건축물 철거, 구조물 부분 해체 및 산업시설 철거를 수행합니다.",
    verified: true,
  },
];

/** ABOUT-02 대표 메시지 */
export const ceoMessage = {
  verified: true,
  heading: "현장마다 다른 철거, 그 차이를 이해합니다.",
  paragraphs: [
    "안녕하십니까. (주)현경건설 홈페이지를 찾아주셔서 감사합니다.",
    "같은 구조의 건물도 주변 환경과 작업 여건에 따라 철거 방법이 달라집니다.",
    "현경건설은 25년 이상 다양한 철거 현장에서 쌓아온 경험과 전문 기술을 바탕으로 각 현장에 적합한 시공 방법을 찾아왔습니다.",
    "일반 건축물부터 고도의 기술력이 필요한 대형 구조물과 산업시설까지, 공사의 규모와 난이도에 관계없이 기본과 원칙을 지키겠습니다.",
    "작은 작업 하나, 마지막 현장 정리까지 책임을 다하겠습니다. 감사합니다.",
  ],
  signature: `${company.name} 대표`,
};

/** HOME-07 / EQ-04 시공 지역 안내 — CHG-003 검토 상태, 실제 가능 범위 확인 전 */
export const serviceArea = {
  title: "전국 현장 상담",
  description: "위치와 규모를 알려주시면 시공 가능 여부와 일정을 안내드립니다.",
  verified: false,
  note: "실제 시공 가능 범위 확인 후 지도와 함께 공개",
};
