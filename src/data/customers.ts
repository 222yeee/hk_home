import type { CustomerSlug, CustomerType } from "@/types/content";
import { images } from "./images";

/**
 * 고객 유형 3종 — docs/01 고객 표, PG-001 HOME-03, PG-004~006
 * 문구는 초안. 수치·실적·보장 표현을 쓰지 않는다.
 */
export const customers: CustomerType[] = [
  {
    slug: "business",
    name: "건설사·기업",
    cardSummary: "건축물·구조물·특수 철거까지, 공정에 맞춘 전문 시공",
    image: images.cardBusiness,
    hubImage: images.hubBusiness,
    select: {
      headline: "공정과 안전을 함께 관리하는 철거 협력 파트너",
      description:
        "건설사 협력 현장에서 쌓아온 경험을 바탕으로 전체 공정 일정에 맞춰 철거·해체 공정을 계획하고 수행합니다.",
      services: ["건축물 철거", "구조물 부분 해체", "철골·특수 구조물 해체", "공정 협력 시공", "폐기물 처리"],
      trustPoints: [
        "약 25년간 이어온 철거 현장 경험",
        "공정 일정에 맞춘 작업 계획과 현장 협의",
        "자체 장비 기반의 신속한 현장 대응",
      ],
      ctaLabel: "건설사·기업 서비스 보기",
    },
    page: {
      eyebrow: "FOR CONSTRUCTION & ENTERPRISE",
      heroImage: images.heroBusiness,
      title: "공정에 맞춘 전문 철거,\n현장과 함께 움직입니다",
      lead: "철거는 전체 공사의 첫 공정입니다. 현경건설은 건설사 협력 시공 경험을 바탕으로 일정·안전·품질 기준에 맞춰 철거 공정을 책임 있게 수행합니다.",
      metaDescription:
        "건설사·기업 현장을 위한 건축물 철거, 구조물 부분 해체, 철골·특수 구조물 해체. 철거특공대에서 이어온 약 25년 현장 경험과 자체 장비의 (주)현경건설.",
      concerns: ["공정 관리", "작업 안전", "시공 품질", "일정 준수"],
      scope: {
        heading: "수행 공사 유형",
        items: [
          { title: "건축물 철거", description: "노후 건축물 전체 철거부터 부지 정리까지 현장 여건에 맞춰 진행합니다." },
          { title: "구조물 부분 해체", description: "보존 구간을 남기고 필요한 부분만 정밀하게 해체합니다." },
          { title: "특수 구조물 철거", description: "철골 구조, 두꺼운 기초, 협소 구간처럼 조건이 까다로운 구조물을 공법을 조합해 해체합니다." },
        ],
      },
      expertise: {
        heading: "협력 현장에서 검증한 공정 협업 역량",
        description:
          "다양한 건설사 협력 현장에서 담당 공종을 수행하며 공정 회의, 안전 기준, 인접 공정과의 간섭 관리에 익숙합니다. 현장 규모와 조건에 맞춰 장비와 공법을 정하고 자체 장비로 투입합니다.",
        image: images.expertiseBusiness,
        items: [
          { title: "공정 연계 계획", description: "전체 공정표에 맞춰 철거 범위와 순서, 장비 투입 시점을 계획합니다." },
          { title: "현장 안전 관리", description: "작업 구역 통제, 비산·소음 관리 등 현장 기준에 맞춘 안전 조치를 협의합니다." },
          { title: "조건별 공법 선택", description: "기계식 해체, 절단 해체, 단계별 해체 중 현장에 맞는 방법을 조합해 보존 구조물 손상을 줄입니다." },
        ],
      },
      procedure: {
        heading: "절차 및 서류",
        description: "현장마다 요구 서류와 절차가 다릅니다. 착수 전 원도급사 기준과 법적 요건을 확인해 필요한 항목을 준비합니다.",
        items: ["현장 실사 및 공정 협의", "작업 계획 및 견적 제출", "현장별 요구 서류 확인·준비", "필요 시 해체계획서 전문가 연계 및 인허가 신청 대행", "시공 및 폐기물 처리", "마무리 확인"],
      },
      faq: [
        {
          question: "공정 일정에 맞춰 작업 일정을 조정할 수 있나요?",
          answer: "현장 실사 시 전체 공정 일정을 함께 확인하고, 장비 투입과 작업 순서를 일정에 맞춰 계획합니다. 일정 변경이 생기면 협의를 거쳐 조정합니다.",
        },
        {
          question: "견적은 어떤 방식으로 받을 수 있나요?",
          answer: "도면과 현장 사진을 바탕으로 1차 상담을 진행하고, 현장 실사 후 철거 범위·장비·폐기물 처리·필요한 행정 절차 비용을 포함한 견적을 드립니다.",
        },
        {
          question: "부분 공종만 협력으로 맡길 수 있나요?",
          answer: "구조물 부분 해체, 내부 철거, 절단 해체 등 특정 공종 단위의 협력도 상담 가능합니다. 협업 범위는 현장 조건을 확인한 뒤 정합니다.",
        },
      ],
      ctaTitle: "현장 공정에 맞춘 철거 계획이 필요하신가요?",
    },
  },
  {
    slug: "property",
    name: "건물주·개인",
    cardSummary: "상가·식당·내부부터 건축물까지, 처음이어도 부담 없이",
    image: images.cardProperty,
    hubImage: images.hubProperty,
    select: {
      headline: "처음 하는 철거도, 비용과 절차를 투명하게",
      description:
        "현장 실사부터 견적, 필요한 행정 절차, 철거와 폐기물 처리까지 한 번에 안내합니다. 추가 비용이 생길 수 있는 조건도 미리 설명드립니다.",
      services: ["건축물 철거", "상가·식당 내부 철거", "인테리어 철거", "인허가 신청 대행", "폐기물 처리"],
      trustPoints: [
        "행정 절차 비용을 포함한 통합 견적",
        "공사 범위와 비용 항목을 명확하게 안내",
        "철거부터 폐기물 처리까지 책임 마무리",
      ],
      ctaLabel: "건물주·개인 서비스 보기",
    },
    page: {
      eyebrow: "FOR PROPERTY OWNERS",
      heroImage: images.heroProperty,
      title: "철거가 처음이어도,\n비용과 절차를 분명하게",
      lead: "얼마가 드는지, 추가 비용은 없는지, 어떤 서류가 필요한지. 건물주와 개인 고객이 가장 궁금해하는 것부터 투명하게 안내합니다.",
      metaDescription:
        "건물주·개인 고객을 위한 건축물·상가·내부 철거. 투명한 견적, 필요 시 인허가 신청 대행과 전문가 연계, 폐기물 처리까지 (주)현경건설이 책임집니다.",
      concerns: ["합리적인 비용", "추가 비용 여부", "공사 기간", "행정 절차", "깔끔한 마무리"],
      scope: {
        heading: "건축물·내부 철거 안내",
        items: [
          { title: "건축물 철거", description: "단독주택, 소규모 건축물 등 건물 전체 철거와 부지 정리를 진행합니다." },
          { title: "상가·식당 내부 철거", description: "원상복구, 업종 변경을 위한 내부 설비·마감재 철거를 진행합니다." },
          { title: "인테리어 철거", description: "리모델링 전 필요한 범위만 철거하고 남는 구조물을 보호합니다." },
        ],
      },
      expertise: {
        heading: "견적부터 마무리까지 원스톱",
        description:
          "현장 실사, 견적, 필요한 행정 절차, 철거, 폐기물 처리를 따로 알아보지 않아도 됩니다. 각 단계의 담당과 비용을 처음부터 분명히 안내합니다.",
        image: images.expertiseProperty,
        items: [
          { title: "현장 실사 기반 견적", description: "현장을 직접 확인한 뒤 철거 범위와 비용 항목을 구분해 견적을 드립니다." },
          { title: "행정 절차 안내", description: "허가·신고 필요 여부를 검토하고 필요하면 전문가 연계와 신청 대행을 지원합니다." },
          { title: "폐기물 처리까지", description: "철거 후 발생하는 폐기물 운반·처리까지 마무리합니다." },
        ],
      },
      extra: [
        {
          id: "cost",
          heading: "견적은 이렇게 산정됩니다",
          description: "철거 비용은 현장마다 달라집니다. 견적서에는 아래 항목을 구분해 안내합니다.",
          items: [
            { title: "건물 규모와 구조", description: "면적, 층수, 구조 형식(철근콘크리트·철골·조적 등)" },
            { title: "철거 범위", description: "전체 철거, 부분 철거, 내부 철거 여부" },
            { title: "현장 접근성", description: "장비 진입 가능 여부, 도로 폭, 인접 건물과의 거리" },
            { title: "폐기물 종류와 양", description: "폐기물 성상별 운반·처리 비용" },
            { title: "행정 절차", description: "허가·신고 대상인 경우 해체계획서 작성 연계 및 신청 대행 비용" },
          ],
          note: "설계 변경이나 추가 공사 요청이 있을 때는 작업 전에 변경 내용과 비용을 먼저 협의합니다.",
        },
        {
          id: "permit",
          heading: "인허가, 필요한 경우에만 정확하게",
          description:
            "모든 철거가 허가·신고 대상은 아닙니다. 현장 규모와 구조, 철거 범위에 따라 필요 여부를 먼저 검토하고, 필요한 경우 해체계획서 작성 전문가 연계와 신청 대행을 지원합니다.",
          items: [
            { title: "필요 여부 검토", description: "현장 규모·구조·철거 범위와 법적 요건을 확인합니다." },
            { title: "전문가 연계", description: "해체계획서 작성이 필요한 경우 관련 전문가와 연계합니다." },
            { title: "신청 대행", description: "필요한 신청 절차를 대행하고 관련 비용을 견적에 포함해 안내합니다." },
          ],
          note: "허가 여부는 관할 기관의 판단에 따르며, 결과를 보장하지 않습니다.",
        },
      ],
      procedure: {
        heading: "필요한 서류",
        description: "현장과 철거 범위에 따라 필요한 서류가 다릅니다. 상담 시 필요한 항목을 정리해 안내합니다.",
        items: ["건물 위치와 현장 사진", "도면(보유 시)", "철거 범위와 희망 일정", "허가·신고 대상인 경우 관련 서류"],
      },
      faq: [
        {
          question: "견적 후 추가 비용이 생길 수 있나요?",
          answer: "견적은 현장 실사 결과를 기준으로 산정합니다. 설계 변경이나 추가 공사 요청 등 견적 범위가 달라지는 경우에는 작업 전에 내용과 비용을 먼저 협의합니다.",
        },
        {
          question: "공사 기간은 얼마나 걸리나요?",
          answer: "건물 규모, 구조, 행정 절차 필요 여부에 따라 달라집니다. 현장 실사 후 예상 일정을 함께 안내합니다.",
        },
        {
          question: "폐기물 처리도 맡길 수 있나요?",
          answer: "철거 후 발생하는 폐기물 운반과 처리까지 견적에 포함해 진행합니다.",
        },
        {
          question: "허가나 신고가 꼭 필요한가요?",
          answer: "모든 철거가 대상은 아닙니다. 현장 조건을 확인해 필요 여부를 안내하고, 필요한 경우 전문가 연계와 신청 대행을 지원합니다.",
        },
      ],
      ctaTitle: "우리 건물 철거, 비용부터 확인해보세요",
    },
  },
  {
    slug: "industrial",
    name: "공장·산업시설",
    cardSummary: "공장·창고·설비·철골 구조물 등 복잡한 산업 현장",
    image: images.cardIndustrial,
    hubImage: images.hubIndustrial,
    select: {
      headline: "고난도 산업 현장, 기술과 장비로 대응합니다",
      description:
        "공장동과 창고, 철골 구조물, 설비 기초까지. 특수 설비와 대형 구조물이 있는 산업 현장을 경험과 자체 장비로 순서 있게 해체합니다.",
      services: ["공장·창고 철거", "철골 구조물 해체", "설비·기초 해체", "부대시설 철거", "폐기물·고철 처리"],
      trustPoints: [
        "대형 구조물·고난도 산업시설 철거 경험",
        "생산 차질을 줄이는 작업 일정 협의",
        "현장 조건에 맞춘 장비 선정과 운용",
      ],
      ctaLabel: "공장·산업시설 서비스 보기",
    },
    page: {
      eyebrow: "FOR FACTORIES & INDUSTRIAL SITES",
      heroImage: images.heroIndustrial,
      title: "복잡한 산업 현장일수록\n경험이 차이를 만듭니다",
      lead: "가동 중인 설비, 대형 기초, 철골 구조물. 산업시설 철거는 순서와 방법이 중요합니다. 현장 조건을 먼저 분석하고 가장 안전한 방법을 제안합니다.",
      metaDescription:
        "공장·창고·산업설비·철골 구조물 철거. 약 25년 현장 경험과 자체 장비로 대형·고난도 산업 현장에 대응하는 (주)현경건설.",
      concerns: ["특수 설비", "고난도 철거", "작업 안전", "생산 차질 최소화"],
      scope: {
        heading: "산업시설 철거 유형",
        items: [
          { title: "공장·창고 철거", description: "공장동, 창고 등 산업용 건축물의 철거와 부지 정리." },
          { title: "설비·기초 해체", description: "대형 설비 기초, 피트 등 두꺼운 콘크리트 구조물의 절단·해체." },
          { title: "철골 구조물 해체", description: "철골 프레임, 플랫폼 등 철골 구조물의 단계별 해체." },
        ],
      },
      expertise: {
        heading: "현장 조건별 기술 대응",
        description:
          "진동과 소음을 줄여야 하는 구간, 인접 설비를 보존해야 하는 구간, 장비 접근이 어려운 구간마다 적합한 공법이 다릅니다. 구간마다 해체 방법을 나누어 계획하고 장비를 조합해 대응합니다.",
        image: images.expertiseIndustrial,
        items: [
          { title: "철골 단계별 해체", description: "하중 흐름을 확인하며 지붕재·트러스·보·기둥 순서로 해체하고, 장비 절단으로 고소 작업을 줄입니다." },
          { title: "설비·기초 해체", description: "대형 설비 기초와 피트는 기계식 해체와 절단 해체 중 조건에 맞는 방법으로 정리합니다." },
          { title: "분류 반출", description: "고철과 콘크리트, 혼합 폐기물을 분류해 반출하고 부지를 정리합니다." },
        ],
      },
      extra: [
        {
          id: "safety",
          heading: "안전과 공정, 착수 전에 협의합니다",
          description: "산업시설은 가동 일정과 안전 기준이 엄격합니다. 착수 전 아래 사항을 함께 확인합니다.",
          items: [
            { title: "작업 구역과 동선", description: "가동 구역과 철거 구역을 분리하고 장비·인원 동선을 정합니다." },
            { title: "작업 시간 협의", description: "생산 일정에 맞춰 작업 시간과 단계를 조율합니다." },
            { title: "설비·유틸리티 확인", description: "전기·배관 등 차단이 필요한 설비를 사전에 확인합니다." },
          ],
        },
      ],
      procedure: {
        heading: "진행 절차",
        description: "현장 실사와 공정 협의를 거쳐 작업 계획을 수립합니다.",
        items: ["현장 실사 및 설비 확인", "공법·장비 선정 및 작업 계획", "견적 및 일정 협의", "필요 시 해체계획서 전문가 연계 및 인허가 신청 대행", "시공 및 폐기물 처리", "마무리 확인"],
      },
      faq: [
        {
          question: "공장 가동 중에도 철거가 가능한가요?",
          answer: "가동 구역과 작업 구역을 분리할 수 있는지 현장 실사로 확인한 뒤 가능 여부와 작업 방식을 안내합니다.",
        },
        {
          question: "대형 설비 기초도 해체할 수 있나요?",
          answer: "기초의 두께와 주변 설비 보존 여부에 따라 굴삭기 브레이커 등 기계식 해체나, 와이어쏘 절단 후 블록 단위로 반출하는 방식을 검토합니다. 구체적인 방법은 현장 조건에 따라 정합니다.",
        },
        {
          question: "작업 범위는 어떻게 정하나요?",
          answer: "설비 철거, 구조물 해체, 폐기물 처리 등 범위를 항목별로 나누어 협의하고 견적에 반영합니다.",
        },
      ],
      ctaTitle: "산업 현장 철거, 조건부터 함께 검토하겠습니다",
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
