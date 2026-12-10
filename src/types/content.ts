/** 이미지 출처 유형 — docs/06, docs/07 */
export type ImageSourceType = "real" | "ai" | "placeholder";

/** 표시 비율 — 컴포넌트는 고정 비율 + object-cover, 또는 부모 크기를 채운다(fill) */
export type ImageRatio = "21/9" | "16/9" | "3/2" | "4/3" | "1/1" | "4/5" | "3/4";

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
  /** 피사체 위치 (CSS object-position). 모바일 크롭 시 주요 피사체 유지 */
  position?: string;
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
  /** HOME-03 카드 이미지 */
  image: ImageAsset;
  /** 철거서비스 허브(PG-003) 이미지 */
  hubImage: ImageAsset;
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
    heroImage: ImageAsset;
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

/**
 * 시공실적 포트폴리오 — 게시판이 아닌 "대표 시공 유형" 단위의 정적 편집 콘텐츠.
 * 사례는 누적·등록을 전제로 하지 않는다. 실제 자료가 준비되면 이 데이터의 문안·이미지만 교체한다.
 */
export type PortfolioLayout =
  /** 전면 이미지 + 단계별 공정 이미지 (대표 기술 사례) */
  | "feature"
  /** 세로 이미지 중심의 비대칭 구성 */
  | "split"
  /** 어두운 배경의 기술 사양 중심 구성 */
  | "technical"
  /** 공정 단계 전환 뷰어 (해체 전 → 중 → 정리) */
  | "sequence"
  /** 모자이크 갤러리 + 확대 보기 */
  | "gallery";

export interface PortfolioStep {
  label: string;
  title: string;
  description: string;
  image?: ImageAsset;
}

export interface PortfolioCase extends Verifiable {
  /** 페이지 내 앵커 (#id) */
  id: string;
  layout: PortfolioLayout;
  /** 공종 — 예: 구조물 부분 해체 */
  discipline: string;
  /** 영문 보조 표기 */
  disciplineEn: string;
  title: string;
  summary: string;
  customers: CustomerSlug[];
  /** 현장 조건 (정성적 설명만 — 수치·발주처·주소 창작 금지) */
  conditions: TitledText[];
  challenge: string;
  steps: PortfolioStep[];
  outcome: string;
  techniques: string[];
  equipment: string[];
  /** 실제 사례로 교체 시 입력. null이면 표시하지 않는다 */
  record: {
    performer: string | null;
    participation: string | null;
    region: string | null;
    period: string | null;
  };
  cover: ImageAsset;
  /** HOME-05 미리보기 전용 이미지 (페이지 내 이미지와 중복 방지) */
  teaser: ImageAsset;
  gallery: ImageAsset[];
  /** technical 레이아웃의 상세 이미지(gallery[0]) 설명 */
  detailCaption?: string;
}

export interface Technology {
  id: string;
  name: string;
  summary: string;
  points: string[];
  /** 기술·장비 페이지(PG-008) 이미지 */
  image: ImageAsset;
  /** 메인 HOME-06 미리보기 이미지 */
  previewImage: ImageAsset;
  /** 관련 포트폴리오 장 id (/projects#id) */
  relatedCase?: string;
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
