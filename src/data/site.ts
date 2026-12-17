import type { ContactChannel, NavItem } from "@/types/content";

/**
 * 회사 공통 정보 — docs/06 "회사 자료", "문의 연락처 확정 정보"
 * 확인되지 않은 정보(대표자·주소 등)는 넣지 않는다.
 */
export const company = {
  name: "(주)현경건설",
  shortName: "현경건설",
  englishName: "HYUNKYUNG E&C",
  /** 보조 브랜드 — 현재 운영 중인 개인사업자. '구.' 표기 금지 */
  subBrand: "철거특공대",
  /** 로고 아래 보조 표기 — 철거특공대를 아는 고객이 알아보도록 이름만 표시. 계승·승계 표현 금지 */
  subBrandTagline: "종합 철거 전문 건설기업 · 철거특공대",
  slogan: "철거의 시작부터 마무리까지, 책임 있게.",
  businessNumber: "228-88-01736",
  /** 25년 이상: 법인 업력이 아닌 철거 현장 경험 (2026-12 사용자 확정) */
  experience: "25년 이상",
  subBrandOpened: "2008.08.14",
  corporationOpened: "2020.12.24",
  /** 대표자·주소는 최종 확인 후 입력 (docs/06) */
  ceo: null as string | null,
  address: null as string | null,
} as const;

export const contact: ContactChannel = {
  phone: {
    display: "032-665-6193",
    tel: "+82326656193",
    verified: false,
    note: "대표전화 현재 사용 여부 확인 필요",
  },
  kakao: {
    // 공식 채널 1:1 채팅 URL 확정 후 입력 (예: https://pf.kakao.com/<채널ID>/chat)
    url: null,
    label: "카카오톡 상담",
    verified: false,
    note: "공식 비즈니스 채널 개설 중",
  },
  email: "hkenc.biz@kakao.com",
};

/** 사이트 URL — 도메인 확정 전 기본값 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const mainNav: NavItem[] = [
  { label: "회사소개", href: "/about" },
  { label: "철거서비스", href: "/services" },
  { label: "시공실적", href: "/projects" },
  { label: "기술·장비", href: "/equipment" },
  { label: "견적문의", href: "/contact" },
];
