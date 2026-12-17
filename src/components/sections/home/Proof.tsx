import { MultiLine } from "@/components/ui/SectionHeading";
import { brand } from "@/data/company";
import { company } from "@/data/site";

import Link from "next/link";
export function Proof() {
  const facts = [
    { value: company.experience, label: "철거 현장 경험" },
    { value: company.corporationOpened.slice(0, 4), label: `${company.name} 법인 개업` },
    { value: "자체 장비", label: "굴삭기·절단 장비·운반 차량" },
  ];
  return (
    <section className="bg-primary-ink py-14 text-white md:py-16" aria-labelledby="home-proof-title">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
        <div className="lg:col-span-7">
          <p className="eyebrow text-sky">전문 해체 기술</p>
          <h2 id="home-proof-title" className="mt-6 text-heading-sm font-bold md:text-[2.25rem]">
            <MultiLine text={brand.proof.title} />
          </h2>
          <p className="mt-5 max-w-xl leading-[1.75] text-white/75">{brand.proof.description}</p>
          <Link className="mt-6 inline-block font-semibold text-white decoration-white/50 hover:decoration-white underline underline-offset-4" href="/equipment">기술·장비 알아보기 →</Link>
        </div>
        <dl className="grid grid-cols-3 border-t border-white/25 lg:col-span-5">
          {facts.map((f) => (
            <div key={f.label} className="pt-5 pr-3">
              <dt className="sr-only">{f.label}</dt>
              <dd className="text-[clamp(1.25rem,2.5vw,2.125rem)] font-bold tracking-[-0.04em] text-white">{f.value}</dd>
              <dd className="mt-1.5 text-xs leading-snug text-white/75 md:text-sm">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
