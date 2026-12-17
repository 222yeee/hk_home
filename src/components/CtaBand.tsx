import { serviceArea } from "@/data/company";
import { isVisible } from "@/lib/site-mode";
import { ContactChannelList } from "./ContactActions";
import { VerifyNote } from "./ui/VerifyNote";
import { MultiLine } from "./ui/SectionHeading";

interface Props {
  id?: string;
  title?: string;
  description?: string;
  /** 견적문의 링크 (고객 유형 전달용 쿼리 포함 가능) */
  quoteHref?: string;
}

/**
 * 문의 CTA — HOME-08 및 각 페이지 하단 CTA 공통.
 * 이미지 없이 왼쪽 제목(+시공 지역 한 줄), 오른쪽 문의 채널 3종을 가는 선의 행으로.
 */
export function CtaBand({
  id,
  title = "철거 공사를 계획하고 계신가요?",
  description = "공사 규모와 현장 여건에 맞는 시공 방법과 견적을 안내해 드립니다.",
  quoteHref,
}: Props) {
  return (
    <section id={id} className={id === "home-contact" ? "bg-surface py-20 md:py-24" : "bg-tint py-20 md:py-24"} aria-labelledby={id ? `${id}-title` : undefined}>
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5" data-reveal>
          <p className="eyebrow text-mid">문의</p>
          <h2 id={id ? `${id}-title` : undefined} className="mt-6 text-balance text-heading-sm font-bold md:text-[2.25rem]">
            <MultiLine text={title} />
          </h2>
          <p className="mt-4 leading-[1.75] text-muted">{description}</p>
          {isVisible(serviceArea) && (
            <p className="mt-6 text-sm text-muted">
              <span className="font-semibold text-ink">{serviceArea.title}</span> · {serviceArea.description}
              <VerifyNote item={serviceArea} className="mt-1 flex" />
            </p>
          )}
        </div>
        <div className="lg:col-span-7" data-reveal>
          <ContactChannelList quoteHref={quoteHref} />
        </div>
      </div>
    </section>
  );
}
