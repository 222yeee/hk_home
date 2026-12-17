import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { images } from "@/data/images";
import { company } from "@/data/site";
import type { CustomerSlug, CustomerType } from "@/types/content";

const pictures = {
  business: [images.heroStructure, images.cuttingDetail, images.cuttingPreview, images.hubBusiness],
  industrial: [images.steelPreview, images.brandSteel, images.teaserPartial, images.steelDetail],
  property: [images.hubProperty, images.c5A, images.c5B, images.brandCleared, images.cardProperty, images.cuttingDetail],
};

export function Scope({ customer }: { customer: CustomerType }) {
  const { slug, page } = customer;
  const items = [...page.scope.items];
  if (slug === "property") items.push(
    { title: "상가 건물 철거", description: "인접 점포의 영업시간과 보행로, 차량 진입 여건을 확인합니다." },
    { title: "벽체·바닥 부분 철거", description: "공사 후 사용할 공간에 맞춰 철거할 구간과 남길 부분을 구분합니다." }
  );
  const factory = slug === "industrial";
  return (
    <section className="container-site py-16 md:py-24">
      {slug === "business" && (
        <dl className="mb-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {[[company.experience, "철거 현장 경험"], ["전문 해체 기술", "고난도 구조물 해체"], ["자체 운용 장비", "굴삭기·절단 장비"], ["공정 관리", "공정표 기반 시공"]].map(([term, value]) => (
            <div className="border-t border-primary pt-5" key={term}>
              <dt className="text-lg font-bold text-primary md:text-2xl">{term}</dt>
              <dd className="mt-2 text-sm text-muted">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <SectionHeading eyebrow={customer.name} title={slug === "property" ? "어떤 철거가 필요하신가요?" : page.scope.heading} />
      <ul className={"mt-10 grid gap-x-8 gap-y-12 " + (factory ? "" : slug === "property" ? "sm:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2")}>
        {items.map((item, i) => (
          <li key={item.title} className={factory ? "grid items-center gap-5 md:grid-cols-2 md:gap-16" : ""}>
            <SiteImage image={pictures[slug][i]} sizes="(min-width:768px) 50vw,100vw" aspectClassName="aspect-[16/9]" className={factory && i % 2 ? "md:order-last" : ""} />
            <div className={factory ? "" : "mt-5"}>
              <p className="label text-mid">0{i + 1}</p>
              <h3 className="mt-2 text-xl font-bold md:text-2xl">{item.title}</h3>
              <p className="mt-3 leading-7 text-muted">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const timeline = [
  ["견적 상담", "위치와 철거 목적, 희망 시기를 알려주세요."],
  ["현장 조사", "건물 구조와 장비 진입 여건을 확인합니다."],
  ["견적 및 계약", "철거 범위와 비용, 일정을 함께 정합니다."],
  ["행정 절차 지원", "필요한 신고·허가 관련 업무를 안내합니다."],
  ["철거 시공", "합의한 범위에 따라 철거합니다."],
  ["현장 인계", "폐기물을 반출하고 정리 상태를 함께 확인합니다."],
];

export function Process({ slug }: { slug: CustomerSlug }) {
  if (slug === "property") return (
    <section id="process" className="container-site grid gap-10 py-16 md:grid-cols-2 md:py-24">
      <div>
        <SectionHeading eyebrow="철거 진행 절차" title="처음 맡기는 철거, 이렇게 진행합니다" />
        <SiteImage image={images.brandPlanning} sizes="50vw" className="mt-8" aspectClassName="aspect-[16/9]" />
      </div>
      <ol className="ml-3 border-l border-line">
        {timeline.map(([title, note], index) => (
          <li key={title} className="relative pb-7 pl-9 last:pb-0">
            <span className="absolute -left-4 grid size-8 place-items-center rounded-full bg-primary text-sm font-bold text-white">{index + 1}</span>
            <h3 className="text-lg font-bold">{title}</h3>
            <p className="mt-1 text-muted">{note}</p>
          </li>
        ))}
      </ol>
    </section>
  );
  const business = slug === "business";
  const steps = business ? ["도면·내역 검토", "현장 조사", "공법·견적 협의", "작업계획 협의", "철거·해체 시공", "현장 인계"] : ["철거·해체", "고철·폐기물 분류", "반출 및 처리", "부지 정리"];
  return (
    <section id="process" className="container-site py-16 md:py-24">
      <SectionHeading eyebrow={business ? "협력 시공 절차" : "철거 후 현장 관리"} title={business ? "전체 공정을 고려한 철거 시공" : "해체부터 반출, 부지 정리까지"} />
      {!business && <SiteImage image={images.hubIndustrial} className="mt-8" sizes="100vw" aspectClassName="aspect-[21/9]" />}
      <ol className={"mt-10 grid grid-cols-2 gap-5 " + (business ? "md:grid-cols-3 lg:grid-cols-6" : "md:grid-cols-4")}>
        {steps.map((step, i) => (
          <li className="border-t border-ink pt-5 text-lg font-bold" key={step}>
            <span className="label mb-3 block text-mid">0{i + 1}</span>{step}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Resources({ slug }: { slug: CustomerSlug }) {
  const business = slug === "business";
  const cards = business ? [
    { image: images.equipmentExcavator, title: "굴삭기", text: "대형 구조물 해체와 협소 공간 작업에 맞춘 장비 구성" },
    { image: images.equipmentCutter, title: "전문 절단 장비", text: "콘크리트 커팅기와 와이어쏘를 활용한 부분 해체" },
    { image: images.equipmentTruck, title: "운반 차량", text: "공정에 맞춘 폐기물과 고철 반출" },
  ] : [
    { image: images.structurePreview, title: "기계식 해체", text: "대규모 구조물 및 콘크리트 기초" },
    { image: images.heroFactory, title: "철골 구조물 해체", text: "대형 철골 프레임과 지붕 트러스" },
    { image: images.cuttingPreview, title: "정밀 절단 해체", text: "인접 설비를 보존하는 기초 절단" },
  ];
  return (
    <section className="bg-surface py-16 md:py-24">
      <div className="container-site">
        <SectionHeading eyebrow="기술·장비" title={business ? "시공에 투입하는 전문 장비" : "구조와 환경에 따른 공법 선택"} />
        <ul className="mt-8 grid gap-8 md:grid-cols-3">
          {cards.map(item => (
            <li key={item.title}>
              <SiteImage image={item.image} sizes="(min-width:768px) 33vw,100vw" aspectClassName="aspect-[3/2]" />
              <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
              <p className="mt-2 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
        <Link href="/equipment" className="mt-8 inline-block font-semibold text-primary underline underline-offset-4">전체 기술·장비 보기 →</Link>
        {!business && (
          <div className="mt-14 grid gap-6 border-t border-line pt-8 md:grid-cols-[1fr_2fr]">
            <h3 className="text-2xl font-bold">착공 전 협의 사항</h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {["생산 일정과 작업 시간", "기존 설비 보존 범위", "전기·배관 담당자 협의", "가동 구역 분리 가능 여부", "장비 진입과 반출 경로", "철거 후 부지 활용 계획"].map(x => <li key={x}>✓　{x}</li>)}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
