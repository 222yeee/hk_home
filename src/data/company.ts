import type { HistoryItem, ProcessStep, Strength, TitledText } from "@/types/content";
import { company } from "./site";

/** HOME-04 핵심 경쟁력 — docs/01 공통 핵심 경쟁력 */
export const strengths: Strength[] = [
  {
    title: "약 25년 철거 현장 경험",
    description: "철거특공대에서 이어온 현장 경험으로 구조와 주변 여건을 먼저 읽고, 현장에 맞는 철거 방법과 순서를 제안합니다.",
    verified: true,
  },
  {
    title: "철거·해체 전문건설업 면허",
    description: "법인 설립 후 전문건설업 면허를 갖추어 대규모 공사 수행 기반을 강화했습니다.",
    verified: false,
    note: "건설업 등록증 확인 후 공식 업종명으로 공개",
  },
  {
    title: "건축물부터 산업시설까지",
    description: "건축물 전체 철거, 구조물 부분 해체, 공장·철골 구조물 해체, 상가 내부 철거까지 규모와 유형이 다른 현장을 수행합니다.",
    verified: true,
  },
  {
    title: "까다로운 현장일수록 공법을 조합",
    description: "협소한 부지, 보존해야 할 인접 구조, 대형 단면과 고소 부재처럼 조건이 까다로운 현장에서는 기계식 해체·절단 해체·단계별 해체를 조합해 대응합니다.",
    verified: true,
  },
  {
    title: "자체 장비 기반의 안정적인 시공",
    description: "굴삭기와 절단 장비, 폐기물 운반 차량을 직접 운용해 장비 수급을 기다리지 않고 현장 일정에 맞춰 안정적으로 시공합니다.",
    verified: true,
  },
  {
    title: "합리적인 견적, 끝까지 책임 시공",
    description: "현장 실사를 바탕으로 비용 항목을 구분해 견적하고, 필요한 현장에 한해 인허가 전문가 연계·신청 대행부터 폐기물 처리와 현장 정리까지 책임집니다.",
    verified: true,
  },
];

/** HOME-02 히어로 하단 핵심 문구 (수치 창작 금지) */
export const heroFacts: TitledText[] = [
  { title: `${company.experience}`, description: "철거특공대에서 이어온 현장 경험" },
  { title: "종합 철거", description: "건축물·구조물·산업시설·내부 철거" },
  { title: "자체 장비", description: "굴삭기·절단 장비·운반 차량 직접 운용" },
];

/** SVC-03 공통 시공 과정 — PG-003 */
export const processSteps: ProcessStep[] = [
  { title: "문의", description: "전화·카카오톡·견적문의 양식으로 현장 정보를 알려주세요." },
  { title: "현장 실사", description: "현장을 직접 확인해 구조, 범위, 접근성을 파악합니다." },
  { title: "공사 계획·견적", description: "철거 방법과 일정, 행정 절차 비용을 포함한 견적을 드립니다." },
  { title: "계약", description: "공사 범위와 비용, 일정을 확정합니다." },
  {
    title: "인허가 지원",
    description: "필요한 현장에 한해 해체계획서 전문가 연계 및 신청을 대행합니다.",
    conditional: true,
  },
  { title: "철거 시공", description: "안전 조치를 갖추고 계획에 따라 시공합니다." },
  { title: "폐기물 처리·마무리", description: "폐기물을 운반·처리하고 현장을 정리합니다." },
  { title: "완료 절차", description: "필요한 경우 완료 신고 등 후속 절차를 안내합니다.", conditional: true },
];

/** ABOUT-03 연혁 — 사업자등록증 기준 날짜만 verified */
export const history: HistoryItem[] = [
  {
    date: null,
    title: "철거 현장 경험의 시작",
    description: "건설사 협력 현장에서 철거·해체 경험을 쌓기 시작. 이후 약 25년간 현장 경험을 이어왔습니다.",
    verified: false,
    note: "경력 시작 연도 확인 필요",
  },
  {
    date: company.subBrandOpened,
    title: "철거특공대 개업",
    description: "철거 전문 개인사업자 철거특공대 개업. 현재도 운영 중입니다.",
    verified: true,
  },
  {
    date: company.corporationOpened,
    title: "(주)현경건설 법인 개업",
    description: "철거특공대의 현장 기술과 경험을 바탕으로 법인 설립.",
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
    title: "직접 수주 확대",
    description: "협력 시공 경험을 바탕으로 건설사·건물주·산업시설 고객에게 직접 책임 시공을 제공합니다.",
    verified: true,
  },
];

/** ABOUT-05 시공 원칙 */
export const principles: TitledText[] = [
  {
    title: "투명한 견적",
    description: "현장 실사를 바탕으로 철거 범위와 비용 항목을 구분해 안내합니다. 범위가 달라지면 작업 전에 먼저 협의합니다.",
  },
  {
    title: "안전 우선",
    description: "작업 구역 통제와 비산·소음 관리 등 현장에 맞는 안전 조치를 갖춘 뒤 시공합니다.",
  },
  {
    title: "책임 있는 마무리",
    description: "폐기물 처리와 현장 정리까지 끝내야 철거가 끝났다고 생각합니다.",
  },
];

/** ABOUT-02 대표 메시지 — 초안, 대표 승인 필요 */
export const ceoMessage = {
  verified: false,
  note: "대표 메시지 초안 — 최종 승인 필요",
  heading: "현장에서 배운 대로, 끝까지 책임지겠습니다",
  paragraphs: [
    "철거특공대 시절부터 수많은 건설사 협력 현장에서 철거와 해체를 맡아 왔습니다. 공정을 지키는 법, 안전을 먼저 챙기는 법, 깔끔하게 마무리하는 법은 모두 현장에서 배웠습니다.",
    "법인 설립 이후에는 전문건설 역량을 갖추어 더 큰 현장을 수행할 수 있는 기반을 다졌습니다. 이제 그 경험을 건설사뿐 아니라 건물주와 산업시설 고객에게 직접 전하고자 합니다.",
    "투명한 견적, 안전한 시공, 책임 있는 마무리. 현경건설이 약속드리는 기본입니다.",
  ],
  signature: `${company.name} 대표`,
};

/** HOME-07 / EQ-04 시공 지역 안내 — CHG-003 검토 상태, 실제 가능 범위 확인 전 */
export const serviceArea = {
  title: "전국 현장 상담",
  description: "현장 위치와 규모를 알려주시면 시공 가능 여부와 일정을 확인해 안내드립니다.",
  verified: false,
  note: "실제 시공 가능 범위 확인 후 지도와 함께 공개",
};
