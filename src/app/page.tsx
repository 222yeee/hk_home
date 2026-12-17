import { CtaBand } from "@/components/CtaBand";
import { Answers } from "@/components/sections/home/Answers";
import { CustomerSelector } from "@/components/sections/home/CustomerSelector";
import { FeaturedPortfolio } from "@/components/sections/home/FeaturedPortfolio";
import { Hero } from "@/components/sections/home/Hero";
import { Proof } from "@/components/sections/home/Proof";
import { customers } from "@/data/customers";
import { pageMetadata, defaultDescription } from "@/lib/seo";

export const metadata = pageMetadata({ description: defaultDescription, path: "/" });

/**
 * PG-001 메인 — 설득 순서: 메시지 → 고객이 묻는 네 가지에 대한 답 → 고객 유형별 대응(E안)
 * → 어려웠던 현장을 푼 사례 → 현장의 평가 → 문의
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Answers />
      {/* 기본 선택: 건설사·기업 (기획 미정 → 첫 번째 유형) */}
      <CustomerSelector customers={customers} defaultSlug="business" />
      <FeaturedPortfolio />
      <Proof />
      <CtaBand id="home-contact" />
    </>
  );
}
