import { CtaBand } from "@/components/CtaBand";
import { CustomerSelector } from "@/components/sections/home/CustomerSelector";
import { FeaturedPortfolio } from "@/components/sections/home/FeaturedPortfolio";
import { Hero } from "@/components/sections/home/Hero";
import { ServiceArea } from "@/components/sections/home/ServiceArea";
import { Strengths } from "@/components/sections/home/Strengths";
import { TechnologyPreview } from "@/components/sections/home/TechnologyPreview";
import { customers } from "@/data/customers";
import { pageMetadata, defaultDescription } from "@/lib/seo";

export const metadata = pageMetadata({ description: defaultDescription, path: "/" });

/** PG-001 메인 */
export default function HomePage() {
  return (
    <>
      <Hero />
      {/* 기본 선택: 건설사·기업 (기획 미정 → 첫 번째 유형) */}
      <CustomerSelector customers={customers} defaultSlug="business" />
      <Strengths />
      <FeaturedPortfolio />
      <TechnologyPreview />
      <ServiceArea />
      <CtaBand id="home-contact" />
    </>
  );
}
