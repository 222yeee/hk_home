import type { Equipment, Technology, TitledText } from "@/types/content";
import { images } from "./images";

/** EQ-01 기술 소개 — 주특기: 콘크리트 커팅 */
export const technologies: Technology[] = [
  {
    id: "cutting",
    name: "콘크리트 커팅",
    summary: "다이아몬드 블레이드로 콘크리트를 정밀하게 절단해, 남겨야 할 구조물은 지키고 필요한 부분만 해체합니다.",
    points: ["보존 구간과 해체 구간의 정밀한 분리", "타격식 해체 대비 진동·소음 저감", "개구부 신설, 슬래브·벽체 부분 철거"],
    image: images.cuttingDetail,
    previewImage: images.cuttingPreview,
    relatedCase: "precision-cutting",
    signature: true,
  },
  {
    id: "wire-saw",
    name: "와이어쏘 절단",
    summary: "다이아몬드 와이어로 두꺼운 기초와 대형 구조물을 블록 단위로 절단해 안전하게 반출합니다.",
    points: ["두꺼운 기초·대형 단면 절단", "장비 접근이 어려운 구간 대응", "블록 단위 절단 후 반출"],
    image: images.wireSawDetail,
    previewImage: images.wireSawPreview,
    relatedCase: "wire-saw",
  },
  {
    id: "structure",
    name: "구조물 해체",
    summary: "구조 안정성을 확인하며 정해진 순서에 따라 건축물과 구조물을 단계적으로 해체합니다.",
    points: ["현장 조건에 맞춘 해체 순서 계획", "굴삭기 및 어태치먼트 활용", "폐기물 분리·반출 동선 계획"],
    image: images.structureDetail,
    previewImage: images.structurePreview,
    relatedCase: "steel-structure",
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
    usage: "구조물 해체, 폐기물 상차, 현장 정리",
    image: images.equipmentExcavator,
    verified: false,
    note: "대표 인터뷰 기준 — 장비 등록 서류로 규격·수량 확인 필요",
  },
  {
    id: "cutter",
    name: "콘크리트 커팅기",
    spec: "다수 보유",
    ownership: "보유",
    usage: "벽체·슬래브 절단, 개구부 신설, 부분 철거",
    image: images.equipmentCutter,
    verified: false,
    note: "대표 인터뷰 기준 — 장비 종류·수량 확인 필요",
  },
  {
    id: "wire-saw",
    name: "와이어쏘",
    spec: null,
    ownership: "보유",
    usage: "두꺼운 기초·대형 구조물 절단",
    image: images.equipmentWireSaw,
    verified: false,
    note: "대표 인터뷰 기준 — 보유 대수 확인 필요",
  },
  {
    id: "truck",
    name: "폐기물 운반 차량",
    spec: null,
    ownership: "보유",
    usage: "철거 폐기물 운반",
    image: images.equipmentTruck,
    verified: false,
    note: "차량 종류·대수 확인 필요",
  },
];

/** EQ-03 현장 조건별 장비 활용 (일반 적용 예) */
export const equipmentUsageCases: TitledText[] = [
  { title: "인접 구조물을 보존해야 할 때", description: "콘크리트 커팅으로 해체 구간을 먼저 분리한 뒤 굴삭기로 해체합니다." },
  { title: "두꺼운 설비 기초를 철거할 때", description: "와이어쏘로 블록 단위 절단 후 반출해 진동과 파편 비산을 줄입니다." },
  { title: "내부 공간·협소 현장일 때", description: "소형 굴삭기와 커팅 장비를 조합해 좁은 공간에서도 작업합니다." },
  { title: "폐기물이 많이 발생할 때", description: "운반 차량과 상차 장비를 연계해 반출 동선을 계획합니다." },
];
