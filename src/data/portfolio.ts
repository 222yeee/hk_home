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
    id: "precision-cutting",
    layout: "feature",
    discipline: "콘크리트 커팅 부분 해체",
    disciplineEn: "Precision Concrete Cutting",
    title: "남길 구조는 지키고,\n필요한 부분만 정확하게",
    summary:
      "기존 건물을 사용하면서 슬래브와 벽체 일부만 들어내야 하는 리모델링·증축 현장. 타격 없이 절단선만으로 해체 범위를 분리하는 현경건설의 주특기 공종입니다.",
    customers: ["business", "property"],
    conditions: [
      { title: "보존 구조", description: "해체 구간과 맞닿은 기둥·보·슬래브는 그대로 사용" },
      { title: "작업 환경", description: "건물 내부 작업, 인접 공간은 사용 중" },
      { title: "관리 요소", description: "진동·소음·분진의 최소화" },
    ],
    challenge:
      "브레이커로 깨어 내면 진동이 보존 구조로 전달되고, 절단 경계가 불규칙해 후속 공정에서 보수가 늘어납니다. 해체 범위를 정확하게 분리하는 것이 핵심이었습니다.",
    steps: [
      {
        label: "STEP 01",
        title: "절단선 계획",
        description: "구조 도면과 현장 실측으로 해체 범위를 확정하고, 벽체에 절단선과 코어 천공 위치를 표시합니다.",
        image: images.c1Step1,
      },
      {
        label: "STEP 02",
        title: "습식 정밀 절단",
        description: "절단 부위에 물을 분사하며 절단해 분진과 열을 억제하고, 곧은 절단면을 확보합니다.",
        image: images.c1Step2,
      },
      {
        label: "STEP 03",
        title: "블록 인양·반출",
        description: "운반 가능한 크기로 나눈 블록을 호이스트로 들어내 반출하고, 개구부 주변을 정리합니다.",
        image: images.c1Step3,
      },
    ],
    outcome: "보존 구조에 충격을 주지 않고, 후속 공정이 바로 이어질 수 있는 매끈한 개구부를 남깁니다.",
    techniques: ["월쏘 습식 절단", "코어 드릴링", "블록 분할 반출"],
    equipment: ["콘크리트 커팅기", "코어 드릴", "체인 호이스트"],
    record: NO_RECORD,
    cover: images.c1Cover,
    teaser: images.teaserCutting,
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
    id: "wire-saw",
    layout: "technical",
    discipline: "설비 기초 와이어쏘 절단",
    disciplineEn: "Diamond Wire Sawing",
    title: "타격이 닿지 않는 두께,\n와이어로 자릅니다",
    summary:
      "대형 설비가 놓였던 두꺼운 철근콘크리트 기초를 와이어쏘로 블록 절단해 반출하는 공종입니다. 단면이 크고 장비 접근이 어려운 곳일수록 효과가 큽니다.",
    customers: ["industrial", "business"],
    conditions: [
      { title: "대상", description: "두꺼운 단면의 설비 기초·대형 구조물" },
      { title: "제약", description: "실내 작업, 주변 설비와 바닥 보존" },
      { title: "요구", description: "진동·파편 비산 최소화" },
    ],
    challenge:
      "브레이커로는 깨는 데 시간이 오래 걸리고, 진동과 파편이 주변 설비에 영향을 줍니다. 단면 크기에 구애받지 않는 절단 방식이 필요했습니다.",
    steps: [
      { label: "01", title: "와이어 루프 설치", description: "천공한 구멍으로 다이아몬드 와이어를 통과시키고 가이드 풀리로 절단 경로를 잡습니다." },
      { label: "02", title: "블록 절단", description: "구동 휠이 와이어를 회전시키며 단면 전체를 습식으로 절단합니다." },
      { label: "03", title: "인양·반출", description: "운반 가능한 블록 단위로 나눠 인양하고 반출합니다." },
    ],
    outcome: "진동과 파편 없이 대형 단면을 정리하고, 남는 바닥과 주변 설비를 보존합니다.",
    techniques: ["다이아몬드 와이어쏘", "코어 천공", "블록 인양"],
    equipment: ["와이어쏘", "코어 드릴", "굴삭기"],
    record: NO_RECORD,
    cover: images.c3Cover,
    teaser: images.teaserWireSaw,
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
  { title: "콘크리트 커팅", description: "벽체·슬래브 절단, 개구부 신설, 부분 해체" },
  { title: "와이어쏘 절단", description: "두꺼운 기초·대형 구조물 블록 절단" },
  { title: "건축물 철거", description: "주거·상업·업무 시설 전체 철거와 부지 정리" },
  { title: "구조물 부분 해체", description: "공정에 맞춘 기존 구조물 일부 해체" },
  { title: "철골·산업시설 해체", description: "공장동 철골, 설비 기초, 부대 구조물" },
  { title: "내부 철거", description: "상가·사무실 마감재·설비 철거, 원상복구 전 정리" },
  { title: "폐기물 처리", description: "분리·운반·처리와 현장 정리까지" },
  { title: "인허가 지원", description: "필요한 현장에 한해 전문가 연계·신청 대행" },
];
