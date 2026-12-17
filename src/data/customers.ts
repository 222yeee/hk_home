import type { CustomerSlug, CustomerType } from "@/types/content";
import { images } from "./images";

/**
 * 고객 유형 3종 — PG-001 HOME-03, PG-003~006
 * 2026-12 재정립: 철거 절차 안내가 아니라 "이 고객의 현장에 현경건설이 어떻게 대응하는가"를 말한다.
 * - select.team: 고객 유형에 맞춘 인력·장비 구성 / select.services: 맡는 현장 유형
 * - page.faq: 고객이 맡기기 전에 묻는 질문과 답(4개 안팎)
 * 수치·실적·허가 보장 표현을 쓰지 않는다.
 */
export const customers: CustomerType[] = [
  {
    slug: "business",
    name: "건설사·기업",
    cardSummary: "대형 구조물 해체부터 정밀한 부분 철거까지",
    image: images.cardBusiness,
    hubImage: images.hubBusiness,
    select: {
      headline: "철거·해체 전문 시공",
      team: "대형 구조물 해체부터 정밀한 부분 철거까지",
      services: ["대형 건축물 및 구조물 해체", "고난도 부분 해체", "전문 절단 공사", "공정 연계 철거"],
      ctaLabel: "건설사·기업 철거 보기",
    },
    page: {
      heroImage: images.heroBusiness,
      title: "까다로운 현장일수록\n시공 역량이 중요합니다.",
      lead: "대형 구조물 해체부터 정밀한 부분 철거까지, 전체 공정에 맞춰 전문 인력과 자체 장비를 투입합니다.",
      metaDescription:
        "건설사·기업 현장의 철거·해체 협력. 공정표에 맞춘 인력·장비 투입, 부분 해체와 철골·대형 구조물 해체. 25년 이상 현장 경험의 (주)현경건설.",
      scope: {
        heading: "주요 시공 분야",
        items: [
          { title: "대형 건축물 및 구조물 해체", description: "중·고층 건축물과 대형 철골·콘크리트 구조물을 해체합니다." },
          { title: "고난도 부분 해체", description: "기존 구조물과 인접 시설을 보존해야 하는 구간의 철거 범위를 검토합니다." },
          { title: "전문 절단 공사", description: "콘크리트 커팅과 와이어쏘를 활용해 벽체와 기초를 정밀하게 절단합니다." },
          { title: "공정 연계 철거", description: "리모델링·증축·신축 공정에 맞춰 철거와 반출 일정을 조율합니다." },
        ],
      },
      faq: [
        { question: "기존 구조물을 남기고 철거할 수 있나요?", answer: "도면과 현장을 대조해 보존할 구간과 철거 경계를 확인한 후 적용 가능한 절단 공법을 안내합니다." },
        { question: "협력업체 등록 문의는 어떻게 하나요?", answer: "협력 시공 문의에 회사명과 담당자 연락처, 필요한 서류를 적어 주세요." },
        {
          question: "공정 일정에 맞출 수 있나요?",
          answer: "실사 때 공정표를 함께 보고 장비 투입과 작업 순서를 맞춥니다. 일정이 바뀌면 인력과 장비를 다시 배치합니다.",
        },
        {
          question: "일부 공종만 맡겨도 되나요?",
          answer: "부분 해체, 내부 철거, 절단 해체 등 공종 단위 협력도 가능합니다. 범위는 현장 확인 후 정합니다.",
        },
        {
          question: "원도급사 안전 기준에 맞출 수 있나요?",
          answer: "작업 구역 통제와 비산·소음 관리를 원도급사 기준에 맞춰 계획하고 협의합니다.",
        },
        {
          question: "견적은 어떻게 받나요?",
          answer: "도면·사진으로 1차 상담 후 실사를 거쳐 철거·장비·폐기물·행정 비용을 나눈 견적을 드립니다.",
        },
      ],
      ctaTitle: "기술력 있는 철거 협력업체를\n찾고 계신가요?",
      ctaLabel: "협력 시공 문의",
      ctaDescription: "공사 개요와 도면을 바탕으로 시공 범위와 공법을 검토해 드립니다.",
    },
  },
  {
    slug: "property",
    name: "건물주·개인",
    cardSummary: "견적과 행정 절차부터 현장 정리까지",
    image: images.cardProperty,
    hubImage: images.hubProperty,
    select: {
      headline: "건물 철거 및 원상복구",
      team: "견적과 행정 절차부터 현장 정리까지",
      services: ["주택 및 노후 건축물 철거", "상가·사무실 원상복구", "리모델링 전 내부 철거", "폐기물 처리 및 부지 정리"],
      ctaLabel: "건물주·개인 철거 보기",
    },
    page: {
      heroImage: images.heroProperty,
      title: "철거의 시작부터\n마무리까지 함께합니다.",
      lead: "단독주택과 상가, 노후 건축물의 철거부터 필요한 행정 절차와 폐기물 처리까지 안내해 드립니다.",
      metaDescription:
        "건물주·개인 고객의 건축물·상가·내부 철거. 항목별 투명한 견적, 필요한 현장에 한해 인허가 전문가 연계·신청 대행, 폐기물 처리까지 (주)현경건설.",
      scope: {
        heading: "주요 시공 분야",
        items: [
          { title: "주택 및 노후 건축물 철거", description: "좁은 골목이나 이웃 건물과 맞닿은 곳은 장비 진입과 주변 보호 방안을 먼저 확인합니다." },
          { title: "상가·사무실 원상복구", description: "건물 관리 기준에 맞춰 철거 범위와 작업 시간을 협의합니다." },
          { title: "리모델링 전 내부 철거", description: "계속 사용할 부분을 보호하고 필요한 구간만 철거합니다." },
          { title: "폐기물 처리 및 부지 정리", description: "폐기물을 분리해 반출하고 협의한 범위까지 정리합니다." },
        ],
      },
      extra: [
        {
          id: "cost",
          heading: "철거 비용은 어떻게 결정되나요?",
          description: "건물의 규모와 구조, 철거 범위, 주변 환경을 확인한 뒤 항목별 견적을 안내합니다.",
          items: [
            { title: "건물 규모와 구조", description: "면적, 층수, 구조 형식(철근콘크리트·철골·조적 등)" },
            { title: "철거 범위", description: "전체 철거, 부분 철거, 내부 철거 여부" },
            { title: "현장 접근성", description: "장비 진입 가능 여부, 도로 폭, 인접 건물과의 거리" },
            { title: "폐기물 종류와 양", description: "폐기물 종류별 운반·처리 비용" },
            { title: "행정 절차", description: "허가·신고 대상인 경우 해체계획서 작성 연계 및 신청 대행 비용" },
          ],
          note: "범위가 바뀌면 작업 전에 내용과 비용을 먼저 협의합니다.",
        },
      ],
      faq: [
        { question: "평당 가격으로 견적을 알 수 있나요?", answer: "같은 면적이라도 건물 구조와 장비 진입 여건, 폐기물 양에 따라 비용이 달라집니다. 현장 조건을 확인한 뒤 견적을 안내합니다." },
        { question: "폐기물 처리도 포함되나요?", answer: "견적을 검토하실 때 운반·처리 대상과 예상 물량을 함께 확인해 드립니다." },
        { question: "사진만으로도 상담할 수 있나요?", answer: "네. 건물 위치와 철거할 부분을 알려주세요. 사진 전달 방법은 상담 시 안내합니다." },
        { question: "현장 방문 비용이 있나요?", answer: "현장 위치와 조사 범위를 알려주시면 방문 일정이 확정되기 전에 비용 여부를 안내해 드립니다." },
        {
          question: "견적 후 추가 비용이 생기지 않나요?",
          answer: "견적은 실사 결과 기준입니다. 범위가 달라지면 작업 전에 내용과 비용을 먼저 협의합니다.",
        },
        {
          question: "허가나 신고가 필요한가요?",
          answer: "규모와 철거 범위에 따라 다릅니다. 필요 여부를 검토하고, 필요한 현장은 전문가 연계와 신청을 대행합니다. 허가 여부는 관할 기관이 판단합니다.",
        },
        {
          question: "공사 기간은 얼마나 걸리나요?",
          answer: "규모·구조·행정 절차에 따라 다릅니다. 실사 후 예상 일정을 함께 안내합니다.",
        },
        {
          question: "상담 전에 무엇을 준비하면 되나요?",
          answer: "현장 위치와 대략적인 철거 범위를 알려주세요. 사진이나 도면이 있으면 상담에 도움이 됩니다.",
        },
      ],
      ctaTitle: "우리 건물의 철거 비용이\n궁금하신가요?",
      ctaLabel: "철거 견적 상담하기",
      ctaDescription: "현장 위치와 대략적인 공사 내용만으로도 상담이 가능합니다.",
    },
  },
  {
    slug: "industrial",
    name: "공장·산업시설",
    cardSummary: "철골 구조물부터 대형 설비 기초까지",
    image: images.cardIndustrial,
    hubImage: images.hubIndustrial,
    select: {
      headline: "산업시설 전문 해체",
      team: "철골 구조물부터 대형 설비 기초까지",
      services: ["공장·창고 철거", "철골 구조물 해체", "설비 기초 철거", "산업시설 부분 철거"],
      ctaLabel: "공장·산업시설 철거 보기",
    },
    page: {
      heroImage: images.heroIndustrial,
      title: "산업시설의 특성을 이해하는\n전문 해체 기술",
      lead: "대형 철골 구조물부터 가동 설비 옆의 부분 철거까지, 생산 일정과 설비 배치를 고려해 해체 계획을 수립합니다.",
      metaDescription:
        "공장·창고·산업설비·철골 구조물 철거. 가동 구역 분리, 구간별 공법·장비 조합, 고철·폐기물 분류 반출. 25년 이상 현장 경험의 (주)현경건설.",
      scope: {
        heading: "주요 시공 분야",
        items: [
          { title: "공장·창고 철거", description: "공장동과 물류창고 등 대규모 건축물을 해체합니다." },
          { title: "철골 구조물 해체", description: "철골 기둥과 보, 지붕 트러스의 구조에 맞춰 해체 계획을 세웁니다." },
          { title: "설비 기초 철거", description: "두꺼운 콘크리트 기초의 절단과 반출 방법을 검토합니다." },
          { title: "산업시설 부분 철거", description: "가동 구역과 작업 구역을 분리할 수 있는지 확인하고 생산 일정에 맞춰 작업 시간을 협의합니다." },
        ],
      },
      faq: [
        { question: "설비 교체 기간에 맞출 수 있나요?", answer: "기존 설비 반출일과 새 설비 반입일을 알려주시면 기초 철거와 현장 인계에 필요한 기간을 검토합니다." },
        {
          question: "공장 가동 중에도 가능한가요?",
          answer: "가동 구역과 작업 구역을 분리할 수 있는지 실사로 확인한 뒤 가능 여부와 작업 방식을 안내합니다.",
        },
        {
          question: "대형 설비 기초도 해체할 수 있나요?",
          answer: "두께와 주변 설비 보존 여부에 따라 기계식 해체 또는 와이어쏘 절단 후 블록 반출을 검토합니다.",
        },
        {
          question: "전기·배관 같은 설비는요?",
          answer: "차단이 필요한 설비를 착수 전에 함께 확인하고 작업 순서에 반영합니다.",
        },
        {
          question: "고철과 폐기물은 어떻게 처리하나요?",
          answer: "고철·콘크리트·혼합 폐기물을 분류해 반출하고 부지를 정리합니다.",
        },
      ],
      ctaTitle: "공장 철거나 설비 이전을\n계획하고 계신가요?",
      ctaLabel: "산업시설 철거 문의",
      ctaDescription: "현장 여건에 적합한 해체 방법과 시공 범위를 검토해 드립니다.",
    },
  },
];

export const customerSlugs = customers.map((c) => c.slug);

export function getCustomer(slug: string): CustomerType | undefined {
  return customers.find((c) => c.slug === slug);
}

export const customerLabel: Record<CustomerSlug, string> = {
  business: "건설사·기업",
  property: "건물주·개인",
  industrial: "공장·산업시설",
};
