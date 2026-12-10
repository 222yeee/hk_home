import type { PortfolioCase } from "@/types/content";
import { images } from "./images";

/**
 * 시공실적 포트폴리오 — PG-007 / HOME-05
 *
 * 운영 원칙
 * - 게시판이 아니다. 회사의 대표 시공 역량을 보여 주는 "완성된 포트폴리오"로, 사례를 계속 추가·누적하지 않는다.
 * - 사례마다 layout이 달라 같은 카드가 반복되지 않는다. 사례를 바꿀 때는 문안·이미지만 교체한다.
 *
 * 현재 상태 (중요)
 * - 아래 사례는 AI 생성 이미지와 공종 설명으로 구성한 "개발·디자인 검수용 예시"다 → verified: false
 * - 실제 공사명·발주처·주소·기간·금액·실적 수치를 쓰지 않는다. record는 모두 null.
 * - verified: false 사례는 공개 모드(NEXT_PUBLIC_SITE_MODE=public)에서 자동으로 숨겨진다.
 *
 * 실제 사례로 교체하는 방법
 * 1) 실제 사진을 public/images/ 에 넣고 src/data/images.ts 의 해당 항목 src·sourceType 수정
 * 2) 문안(title·summary·conditions·steps 등)을 실제 현장 기준으로 수정
 * 3) record(수행 주체·참여 형태·지역·기간)를 확인된 범위만 입력 — 공개 승인된 정보만
 * 4) 증빙·공개 승인 확인 후 verified: true
 */
const EXAMPLE_NOTE = "AI 생성 이미지 기반 공종 예시 — 실제 시공 사례 아님";
const NO_RECORD = { performer: null, participation: null, region: null, period: null };

export const portfolio: PortfolioCase[] = [
  {
    id: "large-building",
    layout: "feature",
    discipline: "중·고층 건축물 철거",
    disciplineEn: "Mid & High-rise Building Demolition",
    title: "도심 한가운데의 큰 건물도,\n한 층씩 계획대로",
    summary:
      "도로와 이웃 건물에 둘러싸인 중·고층 철근콘크리트 건물을 상부층부터 순서대로 해체하는 공종입니다. 가설·안전 설비, 장비 배치, 반출 동선을 하나의 계획으로 묶어 진행합니다.",
    customers: ["business", "property"],
    conditions: [
      { title: "건물 규모", description: "여러 층의 철근콘크리트 구조, 넓은 바닥 면적" },
      { title: "주변 환경", description: "가까운 도로·보행로·인접 건물" },
      { title: "관리 요소", description: "낙하물·분진·소음, 대량의 폐기물 반출" },
    ],
    challenge:
      "높은 건물을 아래에서 한 번에 무너뜨릴 수는 없습니다. 주변을 보호하면서 층별로 해체하고, 쏟아지는 잔재를 막힘 없이 반출하는 것이 관건이었습니다.",
    steps: [
      {
        label: "STEP 01",
        title: "가설·안전 설비",
        description: "건물 외곽에 비계와 분진망을 두르고, 도로·보행로 쪽 작업 구역을 분리해 낙하물과 비산을 막습니다.",
        image: images.c0Step1,
      },
      {
        label: "STEP 02",
        title: "상부층부터 순차 해체",
        description: "구조 검토에 따라 장비를 상부층에 올려 한 층씩 해체하고, 살수로 분진을 억제합니다.",
        image: images.c0Step2,
      },
      {
        label: "STEP 03",
        title: "선별·반출",
        description: "콘크리트·철근·혼합 폐기물을 분리해 모으고, 운반 차량 동선을 관리하며 반출합니다.",
        image: images.c0Step3,
      },
    ],
    outcome: "주변을 지키면서 계획한 순서대로 건물을 낮추고, 선별된 잔재와 정리된 부지로 다음 공정을 바로 이어 갈 수 있게 합니다.",
    techniques: ["층별 순차 해체", "가설 분진망·살수", "잔재 선별 반출"],
    equipment: ["굴삭기", "폐기물 운반 차량"],
    record: NO_RECORD,
    cover: images.c0Cover,
    teaser: images.teaserLarge,
    gallery: [],
    verified: false,
    note: EXAMPLE_NOTE,
  },
  {
    id: "steel-structure",
    layout: "split",
    discipline: "공장 철골 구조물 해체",
    disciplineEn: "Steel Structure Dismantling",
    title: "높은 철골 프레임을\n순서대로, 안전하게",
    summary:
      "가동을 멈춘 공장동의 철골 프레임과 지붕 트러스를 해체하고 부지를 정리하는 공종입니다. 높이와 하중 흐름을 읽고 해체 순서를 짜는 것이 안전을 좌우합니다.",
    customers: ["industrial"],
    conditions: [
      { title: "구조 형식", description: "철골 기둥·보와 지붕 트러스로 이루어진 대공간 구조" },
      { title: "위험 요소", description: "부재 절단 시 하중 재분배와 낙하 위험" },
      { title: "부지 조건", description: "인접 시설 가동 여부에 따라 작업 구역 분리 필요" },
    ],
    challenge:
      "무작위로 부재를 절단하면 남은 프레임이 한쪽으로 쏠릴 수 있습니다. 구조 안정성을 유지하면서 상부부터 단계적으로 해체해야 했습니다.",
    steps: [
      { label: "01", title: "해체 순서 계획", description: "하중 흐름을 기준으로 지붕재 → 트러스 → 보 → 기둥 순서와 작업 반경을 계획합니다." },
      { label: "02", title: "장비 절단 해체", description: "굴삭기 유압 커터로 작업자가 높은 곳에 오르지 않고 부재를 절단합니다." },
      { label: "03", title: "고철 분류·부지 정리", description: "해체한 철골을 규격별로 분류해 반출하고, 바닥 슬래브와 부지를 정리합니다." },
    ],
    outcome: "작업자의 고소 작업을 줄이고, 분류된 고철과 정리된 부지로 다음 단계를 바로 시작할 수 있게 합니다.",
    techniques: ["단계별 순차 해체", "장비 절단(유압 커터)", "고철 분류 반출"],
    equipment: ["굴삭기", "유압 커터", "폐기물 운반 차량"],
    record: NO_RECORD,
    cover: images.c2Cover,
    teaser: images.teaserSteel,
    gallery: [images.c2Detail, images.c2Wide],
    verified: false,
    note: EXAMPLE_NOTE,
  },
  {
    id: "partial-demolition",
    layout: "technical",
    discipline: "구조물 부분 해체",
    disciplineEn: "Selective Structural Demolition",
    title: "남길 구조는 지키고,\n필요한 부분만 들어냅니다",
    summary:
      "리모델링·증축·설비 교체를 위해 건물이나 시설을 사용하면서 슬래브·벽체·설비 기초 일부만 해체하는 공종입니다. 대상과 주변 조건에 따라 절단·천공·소형 장비 해체를 조합합니다.",
    customers: ["business", "industrial", "property"],
    conditions: [
      { title: "대상", description: "슬래브·벽체 일부, 두꺼운 설비 기초" },
      { title: "제약", description: "맞닿은 기둥·보·바닥과 주변 설비는 그대로 사용" },
      { title: "요구", description: "진동·소음·분진 최소화, 정확한 해체 경계" },
    ],
    challenge:
      "브레이커로만 깨어 내면 진동이 보존 구조로 전달되고 경계가 불규칙해집니다. 해체할 부분과 남길 부분을 먼저 정확히 나누는 것이 핵심이었습니다.",
    steps: [
      { label: "01", title: "해체 범위 확정", description: "구조 도면과 현장 실측으로 해체 범위와 보존 구간을 정하고, 경계선과 천공 위치를 표시합니다." },
      { label: "02", title: "경계 분리", description: "조건에 따라 콘크리트 커팅·와이어쏘로 경계를 먼저 끊어 진동이 보존 구조로 전달되지 않게 합니다." },
      { label: "03", title: "해체·반출", description: "분리한 구간을 블록 단위로 인양하거나 소형 장비로 해체해 반출하고, 주변을 정리합니다." },
    ],
    outcome: "보존 구조에 무리를 주지 않고, 후속 공정이 바로 이어질 수 있는 깨끗한 경계를 남깁니다.",
    techniques: ["경계 절단(콘크리트 커팅·와이어쏘)", "코어 천공", "블록 인양·소형 장비 해체"],
    equipment: ["절단 장비", "코어 드릴", "소형 굴삭기"],
    detailCaption: "절단으로 경계를 나눈 단면 — 블록 단위로 반출하므로 주변 바닥과 설비를 보존할 수 있습니다.",
    record: NO_RECORD,
    cover: images.c1Cover,
    teaser: images.teaserPartial,
    gallery: [images.c3Block],
    verified: false,
    note: EXAMPLE_NOTE,
  },
  {
    id: "building-demolition",
    layout: "sequence",
    discipline: "노후 건축물 철거·부지 정리",
    disciplineEn: "Building Demolition & Site Clearing",
    title: "절차부터 빈 땅까지,\n한 번에 맡기는 철거",
    summary:
      "주거·상업 지역의 노후 건축물을 철거하고 부지를 정리하는 공종입니다. 필요한 현장은 해체 허가·신고 절차를 전문가와 연계해 함께 준비합니다.",
    customers: ["property", "business"],
    conditions: [
      { title: "주변 환경", description: "좁은 도로, 가까운 이웃 건물" },
      { title: "행정 절차", description: "규모에 따라 해체 허가·신고 필요 — 필요한 현장에 한해 전문가 연계" },
      { title: "마무리", description: "폐기물 처리와 부지 정리까지 포함" },
    ],
    challenge:
      "이웃 건물과 통행로가 가까워 분진·소음 관리가 중요하고, 행정 절차와 폐기물 처리까지 여러 업체를 따로 챙겨야 하는 부담이 있었습니다.",
    steps: [
      {
        label: "해체 전",
        title: "가설 펜스·분진망 설치",
        description: "현장 실사 후 필요한 절차를 안내하고, 가설 펜스와 분진망으로 작업 구역을 분리합니다.",
        image: images.c4Before,
      },
      {
        label: "해체 중",
        title: "상부부터 순차 해체",
        description: "살수로 분진을 억제하며 상부층부터 순서대로 해체하고, 폐기물을 종류별로 분리합니다.",
        image: images.c4During,
      },
      {
        label: "정리 완료",
        title: "반출·부지 정리",
        description: "폐기물을 운반·처리하고 부지를 평탄하게 정리해, 다음 계획을 바로 시작할 수 있게 합니다.",
        image: images.c4After,
      },
    ],
    outcome: "철거 결정부터 빈 대지가 되기까지 한 곳에서 책임집니다. 행정 절차 비용은 견적에 포함해 안내합니다.",
    techniques: ["상부층 순차 해체", "살수 분진 억제", "폐기물 분리 반출"],
    equipment: ["굴삭기", "폐기물 운반 차량"],
    record: NO_RECORD,
    cover: images.c4During,
    teaser: images.teaserBuilding,
    gallery: [],
    verified: false,
    note: EXAMPLE_NOTE,
  },
  {
    id: "interior-strip-out",
    layout: "gallery",
    discipline: "상가 내부 철거·원상복구",
    disciplineEn: "Interior Strip-out",
    title: "영업 중인 이웃 옆에서,\n조용하고 깔끔하게",
    summary:
      "임대 종료나 리모델링을 앞둔 상가 내부의 마감재·설비를 철거하고 원상복구 전 상태로 정리하는 공종입니다.",
    customers: ["property"],
    conditions: [
      { title: "주변", description: "같은 건물의 다른 점포는 정상 영업" },
      { title: "범위", description: "천장·벽체 마감재, 바닥재, 설비 철거" },
      { title: "요구", description: "작업 시간 협의, 공용부 보양" },
    ],
    challenge:
      "공용 복도와 엘리베이터를 함께 쓰는 건물이라 소음·분진과 폐기물 반출 동선이 이웃 점포에 영향을 주지 않도록 해야 했습니다.",
    steps: [
      { label: "01", title: "보양·작업 시간 협의", description: "공용부를 보양하고 건물 관리 측과 작업·반출 시간을 협의합니다." },
      { label: "02", title: "순차 철거", description: "천장 → 벽체 → 바닥 순으로 철거하며 분진 차단 조치를 유지합니다." },
      { label: "03", title: "분리 배출·정리", description: "폐기물을 성상별로 분리 포장해 반출하고 공간을 정리합니다." },
    ],
    outcome: "이웃 점포의 영업을 지키면서, 다음 공사나 반환이 바로 가능한 상태로 공간을 넘겨드립니다.",
    techniques: ["분진 차단·보양", "순차 철거", "성상별 분리 배출"],
    equipment: ["소형 장비", "폐기물 운반 차량"],
    record: NO_RECORD,
    cover: images.c5A,
    teaser: images.teaserInterior,
    gallery: [images.c5B, images.c5C],
    verified: false,
    note: EXAMPLE_NOTE,
  },
];

/** 포트폴리오 하단 — 사례 외 대응 가능한 공종 (정성적 안내, 실적 수치 없음) */
export const capabilities: { title: string; description: string }[] = [
  { title: "건축물 철거", description: "주거·상업·업무 시설 전체 철거와 부지 정리" },
  { title: "구조물 부분 해체", description: "공정에 맞춘 기존 구조물 일부 해체, 개구부 신설" },
  { title: "철골·산업시설 해체", description: "공장동 철골, 설비 기초, 플랫폼·부대 구조물" },
  { title: "내부 철거", description: "상가·사무실 마감재·설비 철거, 원상복구 전 정리" },
  { title: "절단 해체", description: "콘크리트 커팅·와이어쏘를 활용한 보존 구간 분리, 대형 단면 절단" },
  { title: "폐기물 처리", description: "분리·운반·처리와 현장 정리까지" },
  { title: "인허가 지원", description: "필요한 현장에 한해 전문가 연계·신청 대행" },
  { title: "공정 협력 시공", description: "건설사 현장의 철거·해체 공종 단위 협력" },
];
