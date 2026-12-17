import { CtaBand } from "@/components/CtaBand";
import { Answers } from "@/components/sections/home/Answers";
import { CustomerSelector } from "@/components/sections/home/CustomerSelector";
import { FeaturedPortfolio } from "@/components/sections/home/FeaturedPortfolio";
import { Hero } from "@/components/sections/home/Hero";
import { Proof } from "@/components/sections/home/Proof";
import { customers } from "@/data/customers";
import { pageMetadata, defaultDescription } from "@/lib/seo";

export const metadata = pageMetadata({ description: defaultDescription, path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <Answers />
      {/* 기본 선택: 건설사·기업 (기획 미정 → 첫 번째 유형) */}
      <CustomerSelector customers={customers} defaultSlug="business" />
      <Proof />
      <FeaturedPortfolio />
      <CtaBand id="home-contact" />
    </>
  );
}
