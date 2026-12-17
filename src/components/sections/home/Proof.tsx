import { MultiLine } from "@/components/ui/SectionHeading";
import { brand } from "@/data/company";
import { company } from "@/data/site";

/**
 * HOME 현장의 평가 — 말로 강조하지 않고, 고객이 다시 맡긴다는 사실 하나로 신뢰를 전한다.
 * 수치(재의뢰율 등)는 쓰지 않는다. 확인된 사실(현장 경험·법인 설립일)만 보조로 둔다.
 */
export function Proof() {
  const facts = [
    { value: company.experience, label: "철거 현장 경험" },
    { value: company.corporationOpened.slice(0, 4), label: `${company.name} 법인 설립` },
    { value: "자체 장비", label: "굴삭기·절단 장비·운반 차량" },
  ];
  return (
    <section className="bg-white py-20 md:py-24" aria-labelledby="home-proof-title">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
        <div className="lg:col-span-7">
          <p className="eyebrow text-mid">현장의 평가</p>
          <h2 id="home-proof-title" className="mt-6 text-heading-sm font-bold md:text-heading">
            <MultiLine text={brand.proof.title} />
          </h2>
          <p className="mt-5 max-w-xl leading-[1.75] text-muted">{brand.proof.description}</p>
        </div>
        <dl className="grid grid-cols-3 border-t border-ink lg:col-span-5">
          {facts.map((f) => (
            <div key={f.label} className="pt-5 pr-3">
              <dt className="sr-only">{f.label}</dt>
              <dd className="text-xl font-bold tracking-[-0.03em] text-primary md:text-2xl">{f.value}</dd>
              <dd className="mt-1.5 text-xs leading-snug text-muted md:text-sm">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
