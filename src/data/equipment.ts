import type { Equipment, Technology } from "@/types/content";
import { images } from "./images";

/**
 * EQ-01 철거 공법 — 특정 공법을 주특기로 내세우지 않고, 현장 조건에 따라 조합하는 공법들로 소개한다.
 * (2026-12 사용자 요청: 종합 철거 전문기업 포지셔닝, 콘크리트 커팅은 여러 공법 중 하나)
 */
export const technologies: Technology[] = [
  {
    id: "structure",
    name: "건축물·구조물 해체",
    summary: "건물의 구조와 주변 도로, 인접 건물의 위치를 고려해 해체 순서를 정합니다.",
    points: ["구조·주변 여건에 맞춘 해체 순서 계획", "굴삭기 압쇄·브레이커를 활용한 기계식 해체", "살수·분진망으로 비산 관리, 잔재 분리 선별"],
    image: images.structureDetail,
    previewImage: images.structurePreview,
    relatedCase: "large-building",
  },
  {
    id: "steel",
    name: "철골·산업시설 해체",
    summary: "대형 철골의 높이와 하중을 고려해 장비를 선정하고 고소 작업을 줄입니다.",
    points: ["하중 흐름을 고려한 단계별 해체", "장비 절단으로 고소 작업 최소화", "고철·폐기물 분류 반출과 부지 정리"],
    image: images.steelDetail,
    previewImage: images.steelPreview,
    relatedCase: "steel-structure",
  },
  {
    id: "cutting",
    name: "정밀 절단·부분 해체",
    summary: "콘크리트 커팅과 와이어쏘로 기존 구조물과 맞닿은 구간을 정밀하게 절단합니다.",
    points: ["인접 구조를 남기는 부분 해체·개구부 신설", "두꺼운 기초·대형 단면의 블록 절단", "타격식 해체 대비 진동·소음 저감"],
    image: images.cuttingDetail,
    previewImage: images.cuttingPreview,
    relatedCase: "partial-demolition",
  },
  {
    id: "restricted",
    name: "특수 환경 철거",
    summary: "좁은 부지나 가동 중인 시설에서는 작업 구역과 장비 이동 경로를 먼저 검토합니다.",
    points: ["진입로 폭에 따른 소형 장비 선정", "인접 구조물과 설비 보호", "작업 시간과 반출 동선 협의"],
    image: images.heroIndustrial,
    previewImage: images.hubIndustrial,
  },
];

/**
 * EQ-02 장비 목록 — 대표 인터뷰 기준(docs/01).
 * 모델·수량은 보유 증빙 확인 전 verified=false → 공개 모드에서 spec 숨김.
 */
export const equipment: Equipment[] = [
  {
    id: "excavator",
    name: "굴삭기",
    spec: "08 · 035 · 017(2대) · 008급",
    ownership: "보유",
    usage: "건축물·구조물 해체, 철골 해체, 폐기물 상차, 현장 정리",
    image: images.equipmentExcavator,
    verified: false,
    note: "대표 인터뷰 기준 — 장비 등록 서류로 규격·수량 확인 필요",
  },
  {
    id: "cutter",
    name: "절단 장비",
    spec: "콘크리트 커팅기 다수 · 와이어쏘",
    ownership: "보유",
    usage: "보존 구간 분리, 개구부 신설, 두꺼운 기초 절단",
    image: images.equipmentCutter,
    verified: false,
    note: "대표 인터뷰 기준 — 장비 종류·수량 확인 필요",
  },
  {
    id: "truck",
    name: "폐기물 운반 차량",
    spec: null,
    ownership: "보유",
    usage: "철거 폐기물·고철 운반",
    image: images.equipmentTruck,
    verified: false,
    note: "차량 종류·대수 확인 필요",
  },
];

