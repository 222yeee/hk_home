import type { HistoryItem } from "@/types/content";
import { company } from "./site";

/**
 * 브랜드 메시지 (2026-12 재정립) — "철거 안내"가 아니라 "왜 현경건설인가"를 설득한다.
 * 최상급·근거 없는 수치 표현 금지. 경쟁력 서술은 2026-12 사용자 제공 내용(현장 경험·인력/장비 구성·
 * 효율적 운영·투명한 견적·마무리 책임·소개와 재의뢰·협력 현장에서의 평가)에 근거한다.
 */
export const brand = {
  hero: {
    eyebrow: "종합 철거 전문 건설기업",
    title: "어렵다는 철거 현장에서\n방법을 찾습니다",
    lead: `${company.experience} 현장 경험과 직접 운용하는 장비로,\n일정과 비용의 낭비 없이 마지막 정리까지 책임집니다.`,
  },
  /** 고객이 맡기기 전에 묻는 네 가지 — 질문과 현경건설의 답 */
  answers: [
    {
      question: "우리 현장처럼 복잡해도 가능한가요?",
      title: "조건이 까다로울수록 경험이 답을 찾습니다",
      description: "좁은 부지, 남겨야 할 구조, 가동 중인 시설. 현장을 먼저 읽고 공법과 순서를 짭니다.",
    },
    {
      question: "일정과 비용, 낭비 없이 갈 수 있나요?",
      title: "필요한 인력과 장비만, 필요한 때에",
      description: "현장에 맞춰 시공팀과 자체 장비를 꾸려 대기 시간과 인건비 낭비를 줄입니다. 견적은 부풀리지 않습니다.",
    },
    {
      question: "예상 못 한 문제가 생기면요?",
      title: "현장에서 판단하고, 현장에서 풉니다",
      description: "도면과 다른 구조 같은 변수에도 공법과 장비를 바로 조정합니다. 비용이 달라지면 작업 전에 먼저 말씀드립니다.",
    },
    {
      question: "마무리까지 믿고 맡겨도 되나요?",
      title: "정리가 끝나야 철거가 끝납니다",
      description: "폐기물 처리와 부지 정리까지 직접 마쳐, 다음 공정을 바로 시작할 수 있게 넘겨드립니다.",
    },
  ],
  /** 현장의 평가 — 사용자 제공(2026-12). 실제 추천·재의뢰 사례 확보 시 근거로 보강 */
  proof: {
    title: "한 번 맡긴 고객이\n다음 현장도 맡깁니다",
    description: "건설사 협력 현장에서 먼저 실력을 인정받았고, 그 신뢰가 소개와 재의뢰로 이어지고 있습니다.",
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
    title: "직접 수주 확대",
    description: "협력 시공 경험을 바탕으로 건설사·건물주·산업시설 고객에게 직접 책임 시공을 제공합니다.",
    verified: true,
  },
];

/** ABOUT-02 대표 메시지 — 사용자 제공 문안(2026-12 확정) */
export const ceoMessage = {
  verified: true,
  heading: "차이의 증명, 같은 철거는 없습니다.",
  paragraphs: [
    "현경건설 방문을 환영하며, 감사드립니다.",
    "신축의 건축물과 다르게 철거공사란 같은 종류의 철거라 할지라도 제한적인 현장 여건과 조건에 따라 철거 방법에는 많은 차이(差異)가 있습니다. 이 차이(差異)는 공사처리 능력의 차이이며 곧 공사금액의 차이입니다.",
    "저희 현경건설은 현장조건에 따른 순발력 있는 아이디어 공법과, 성실함을 겸비한 철저한 프로정신으로 무장되어 어떤 철거이든 작은 폐기물 처리까지도 소홀함 없이 최선을 다하는 회사입니다.",
    "이 성실한 프로정신은 저희 현경건설과 함께하는 순간 바로 고객님의 것입니다.",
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
