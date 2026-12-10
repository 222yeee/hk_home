import type { Metadata } from "next";
import { company, contact, siteUrl } from "@/data/site";
import { isVisible } from "./site-mode";

export const defaultDescription = `${company.subBrand}에서 이어온 ${company.experience} 철거 현장 경험, ${company.name}의 책임 시공. 건축물·구조물·산업시설·내부 철거를 자체 장비로 수행하고, 인허가 지원과 폐기물 처리까지 책임집니다.`;

/** 페이지별 metadata — title/description/canonical/OG */
export function pageMetadata({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title ? `${title} | ${company.name}` : company.name,
      description,
      url: path,
      siteName: company.name,
      locale: "ko_KR",
      type: "website",
    },
  };
}

/** 구조화 데이터 — 설립일은 법인 등기 확인 전 생략 (docs/07 브랜드 SEO) */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: company.name,
    alternateName: [company.shortName, company.subBrand],
    url: siteUrl,
    email: contact.email,
    ...(isVisible(contact.phone) && contact.phone.verified ? { telephone: contact.phone.display } : {}),
    description: defaultDescription,
    areaServed: "KR",
  };
}
