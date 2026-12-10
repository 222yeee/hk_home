import type { Equipment, Technology, TitledText } from "@/types/content";
import { images } from "./images";

/**
 * EQ-01 철거 공법 — 특정 공법을 주특기로 내세우지 않고, 현장 조건에 따라 조합하는 공법들로 소개한다.
 * (2026-12 사용자 요청: 종합 철거 전문기업 포지셔닝, 콘크리트 커팅은 여러 공법 중 하나)
 */
export const technologies: Technology[] = [
  {
    id: "structure",
    name: "건축물·구조물 해체",
    summary: "구조 안정성을 확인하며 상부층부터 정해진 순서로 해체합니다. 저층 주택부터 중·고층 콘크리트 건물까지 규모에 맞춰 장비와 방법을 정합니다.",
    points: ["구조·주변 여건에 맞춘 해체 순서 계획", "굴삭기 압쇄·브레이커를 활용한 기계식 해체", "살수·분진망으로 비산 관리, 잔재 분리 선별"],
    image: images.structureDetail,
    previewImage: images.structurePreview,
    relatedCase: "large-building",
  },
  {
    id: "steel",
    name: "철골·산업시설 해체",
    summary: "공장동 철골 프레임, 지붕 트러스, 플랫폼과 배관처럼 높고 복잡한 부재를 장비로 절단해 단계적으로 해체합니다.",
    points: ["하중 흐름을 고려한 단계별 해체", "장비 절단으로 고소 작업 최소화", "고철·폐기물 분류 반출과 부지 정리"],
    image: images.steelDetail,
    previewImage: images.steelPreview,
    relatedCase: "steel-structure",
  },
  {
    id: "cutting",
    name: "절단 해체",
    summary: "보존해야 할 구조가 맞닿아 있거나 단면이 두꺼운 구간은 콘크리트 커팅과 와이어쏘로 해체 범위를 분리한 뒤 블록 단위로 반출합니다.",
    points: ["인접 구조를 남기는 부분 해체·개구부 신설", "두꺼운 기초·대형 단면의 블록 절단", "타격식 해체 대비 진동·소음 저감"],
    image: images.cuttingDetail,
    previewImage: images.cuttingPreview,
    relatedCase: "partial-demolition",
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

/** EQ-03 현장 조건별 장비 활용 (일반 적용 예) */
export const equipmentUsageCases: TitledText[] = [
  { title: "중·고층 건축물을 철거할 때", description: "분진망과 가설 설비를 갖춘 뒤 굴삭기로 상부층부터 순서대로 해체하고, 잔재를 선별해 반출합니다." },
  { title: "공장·철골 구조물을 해체할 때", description: "하중 흐름에 따라 해체 순서를 정하고, 장비 절단으로 작업자의 고소 작업을 줄입니다." },
  { title: "인접 구조를 남기거나 단면이 두꺼울 때", description: "절단 장비로 해체 범위를 먼저 분리한 뒤 굴삭기와 함께 해체·반출합니다." },
  { title: "내부 공간·협소 현장일 때", description: "소형 굴삭기와 소형 장비를 조합하고, 운반 차량과 반출 동선을 함께 계획합니다." },
];
