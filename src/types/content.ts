/** 이미지 출처 유형 — docs/06, docs/07 */
export type ImageSourceType = "real" | "ai" | "placeholder";

export type ImageRatio = "16/9" | "4/3" | "3/2" | "3/4";

export interface ImageAsset {
  src: string;
  alt: string;
  sourceType: ImageSourceType;
  /** 실제 자료로 교체가 필요한지 여부 */
  needsReplacement: boolean;
  /** 교체 시 사용할 권장 파일명 (public/images/ 기준) */
  targetFile: string;
  ratio: ImageRatio;
  /** 실제 사진/AI 이미지 생성 시 참고 프롬프트 */
  prompt?: string;
  /** 문서형 샘플(등록증·면허 수첩) 여부 — 공개 모드에서 숨김 */
  isDocumentSample?: boolean;
}

/** 공개 전 확인이 필요한 정보 — verified=false면 공개 모드에서 숨김 */
export interface Verifiable {
  verified: boolean;
  /** 확인이 필요한 이유(미리보기 모드 표시용) */
  note?: string;
}

export type CustomerSlug = "business" | "property" | "industrial";

export interface NavItem {
  label: string;
  href: string;
}

export interface TitledText {
  title: string;
  description: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface CustomerType {
  slug: CustomerSlug;
  name: string;
  /** HOME-03 카드 보조 문구 */
  cardSummary: string;
  image: ImageAsset;
  /** HOME-03 선택 시 변경되는 콘텐츠 */
  select: {
    headline: string;
    description: string;
    services: string[];
    trustPoints: string[];
    ctaLabel: string;
  };
  /** 상세 페이지 (PG-004~006) */
  page: {
    eyebrow: string;
    title: string;
    lead: string;
    metaDescription: string;
    concerns: string[];
    scope: { heading: string; items: TitledText[] };
    expertise: { heading: string; description: string; items: TitledText[]; image: ImageAsset };
    /** PROP-03 견적 산정 요소 등 고객별 추가 섹션 */
    extra?: { id: string; heading: string; description: string; items: TitledText[]; note?: string }[];
    procedure: { heading: string; description: string; items: string[] };
    faq: Faq[];
    ctaTitle: string;
  };
}

export interface ProcessStep {
  title: string;
  description: string;
  /** 현장 조건에 따라 생략되는 단계 */
  conditional?: boolean;
}

export interface Strength extends Verifiable {
  title: string;
  description: string;
}

export interface Project extends Verifiable {
  id: string;
  title: string;
  customer: CustomerSlug;
  workType: string;
  /** 지역 — 미확인 시 null(“확인 후 공개”) */
  region: string | null;
  period: string | null;
  /** 수행 주체 — 철거특공대 | (주)현경건설, 미확인 시 null */
  performer: string | null;
  /** 참여 형태 — 직접 시공 | 협력 시공, 미확인 시 null */
  participation: string | null;
  scope: string;
  challenge: string;
  solution: string;
  equipment: string[];
  images: { before: ImageAsset; after: ImageAsset };
  featured?: boolean;
}

export interface Technology {
  id: string;
  name: string;
  summary: string;
  points: string[];
  image: ImageAsset;
  signature?: boolean;
}

export interface Equipment extends Verifiable {
  id: string;
  name: string;
  /** 규격·모델 — 대표 인터뷰 기준, 확인 전 공개 모드에서 숨김 */
  spec: string | null;
  ownership: "보유" | "협력" | null;
  usage: string;
  image: ImageAsset;
}

export interface HistoryItem extends Verifiable {
  date: string | null;
  title: string;
  description: string;
}

export interface ContactChannel {
  phone: { display: string; tel: string } & Verifiable;
  kakao: { url: string | null; label: string } & Verifiable;
  email: string;
}
