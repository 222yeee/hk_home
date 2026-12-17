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
    cardSummary: "공정표에 맞춰 움직이는 철거 협력",
    image: images.cardBusiness,
    hubImage: images.hubBusiness,
    select: {
      headline: "철거가 늦으면 전체 공정이 밀립니다",
      team: "공정과 현장 규모에 맞춰 해체·절단 인력과 자체 장비를 투입합니다.",
      services: ["공정 사이에 끼인 철거", "기존 구조를 남기는 부분 해체", "철골·대형 구조물", "공종 단위 협력 시공"],
      ctaLabel: "건설사·기업 철거 보기",
    },
    page: {
      heroImage: images.heroBusiness,
      title: "철거가 늦으면\n전체 공정이 밀립니다",
      lead: "공정표에 맞춰 인력과 장비를 투입하고, 인접 공정과의 간섭까지 관리합니다.",
      metaDescription:
        "건설사·기업 현장의 철거·해체 협력. 공정표에 맞춘 인력·장비 투입, 부분 해체와 철골·대형 구조물 해체. 25년 이상 현장 경험의 (주)현경건설.",
      scope: {
        heading: "이런 현장을 맡습니다",
        items: [
          { title: "공정 사이에 끼인 철거", description: "앞뒤 공정 일정이 정해진 현장. 투입 시점과 작업 순서를 공정표에 맞춥니다." },
          { title: "남겨야 할 구조가 있는 해체", description: "기존 구조를 쓰면서 일부만 들어내는 현장. 절단으로 경계를 먼저 나눕니다." },
          { title: "철골·대형 구조물", description: "높고 무거운 부재. 장비 절단으로 고소 작업을 줄이며 단계별로 해체합니다." },
        ],
      },
      faq: [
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
      ctaTitle: "공정표를 보내주시면\n철거 일정부터 맞춰 드립니다",
    },
  },
  {
    slug: "property",
    name: "건물주·개인",
    cardSummary: "처음 하는 철거도 비용과 절차까지",
    image: images.cardProperty,
    hubImage: images.hubProperty,
    select: {
      headline: "얼마가 들지, 무엇이 필요한지부터 분명하게",
      team: "현장 규모에 맞는 인력과 장비만 투입해 불필요한 비용을 줄입니다.",
      services: ["단독주택·소규모 건물", "상가·식당 원상복구", "리모델링 전 내부 철거", "인허가 신청 대행"],
      ctaLabel: "건물주·개인 철거 보기",
    },
    page: {
      heroImage: images.heroProperty,
      title: "처음 하는 철거도,\n비용과 절차까지 분명하게",
      lead: "필요한 인력과 장비만 투입하고, 견적은 항목별로 나눠 드립니다. 행정 절차도 함께 챙깁니다.",
      metaDescription:
        "건물주·개인 고객의 건축물·상가·내부 철거. 항목별 투명한 견적, 필요한 현장에 한해 인허가 전문가 연계·신청 대행, 폐기물 처리까지 (주)현경건설.",
      scope: {
        heading: "이런 현장을 맡습니다",
        items: [
          { title: "좁은 골목, 붙어 있는 이웃", description: "장비 진입이 어렵고 이웃과 맞닿은 현장. 소형 장비와 분진 차단으로 대응합니다." },
          { title: "영업 중인 건물의 원상복구", description: "다른 점포가 영업 중인 건물. 작업 시간과 반출 동선을 관리합니다." },
          { title: "리모델링 전 부분 철거", description: "남길 구조는 보호하고 필요한 범위만 철거합니다." },
        ],
      },
      extra: [
        {
          id: "cost",
          heading: "견적에 숨은 항목이 없도록",
          description: "견적서에는 아래 항목을 나눠 적습니다.",
          items: [
            { title: "건물 규모와 구조", description: "면적, 층수, 구조 형식(철근콘크리트·철골·조적 등)" },
            { title: "철거 범위", description: "전체 철거, 부분 철거, 내부 철거 여부" },
            { title: "현장 접근성", description: "장비 진입 가능 여부, 도로 폭, 인접 건물과의 거리" },
            { title: "폐기물 종류와 양", description: "폐기물 성상별 운반·처리 비용" },
            { title: "행정 절차", description: "허가·신고 대상인 경우 해체계획서 작성 연계 및 신청 대행 비용" },
          ],
          note: "범위가 바뀌면 작업 전에 내용과 비용을 먼저 협의합니다.",
        },
      ],
      faq: [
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
          answer: "건물 위치와 현장 사진, 철거 범위와 희망 일정이면 충분합니다. 도면은 있으면 함께 보내 주세요.",
        },
      ],
      ctaTitle: "우리 건물 철거,\n비용부터 확인해 보세요",
    },
  },
  {
    slug: "industrial",
    name: "공장·산업시설",
    cardSummary: "가동 설비 옆, 대형 철골·기초까지",
    image: images.cardIndustrial,
    hubImage: images.hubIndustrial,
    select: {
      headline: "가동 일정을 지키며, 순서대로 해체합니다",
      team: "구간마다 공법을 나누고 철골·절단·운반 장비를 조합해 투입합니다.",
      services: ["가동 설비 옆 해체", "공장동·창고 철거", "철골 구조물 해체", "대형 설비 기초 절단"],
      ctaLabel: "공장·산업시설 철거 보기",
    },
    page: {
      heroImage: images.heroIndustrial,
      title: "가동 중인 공장 옆에서도\n순서대로 해체합니다",
      lead: "가동 구역과 작업 구역을 나누고, 구간마다 공법과 장비를 달리합니다.",
      metaDescription:
        "공장·창고·산업설비·철골 구조물 철거. 가동 구역 분리, 구간별 공법·장비 조합, 고철·폐기물 분류 반출. 25년 이상 현장 경험의 (주)현경건설.",
      scope: {
        heading: "이런 현장을 맡습니다",
        items: [
          { title: "가동 설비 옆 해체", description: "생산 구역과 작업 구역을 분리하고 작업 시간을 협의합니다." },
          { title: "높은 철골 프레임", description: "하중 흐름에 따라 순서를 정하고 장비 절단으로 고소 작업을 줄입니다." },
          { title: "두꺼운 설비 기초", description: "기계식 해체와 절단을 조건에 맞게 써 블록 단위로 반출합니다." },
        ],
      },
      faq: [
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
      ctaTitle: "산업 현장 철거,\n조건부터 함께 검토하겠습니다",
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
