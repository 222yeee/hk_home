import { images } from "@/data/images";
import type { ImageAsset } from "@/types/content";
import { ContactChannelList } from "./ContactActions";
import { MultiLine } from "./ui/SectionHeading";
import { SiteImage } from "./ui/SiteImage";

interface Props {
  id?: string;
  title?: string;
  description?: string;
  /** 견적문의 링크 (고객 유형 전달용 쿼리 포함 가능) */
  quoteHref?: string;
  /** 배경 이미지 — 페이지마다 다른 장면을 쓸 수 있다 */
  image?: ImageAsset;
}

/** 문의 CTA — HOME-08 및 각 페이지 하단 CTA 공통 */
export function CtaBand({
  id,
  title = "현장 상황을 알려주시면\n맞는 철거 방법을 제안드립니다",
  description = "도면이나 현장 사진이 없어도 괜찮습니다. 전화, 카카오톡, 견적문의 중 편한 방법으로 연락주세요.",
  quoteHref,
  image = images.ctaDefault,
}: Props) {
  return (
    <section id={id} className="relative isolate overflow-hidden bg-primary-deep text-white" aria-labelledby={id ? `${id}-title` : undefined}>
      <div className="absolute inset-0 -z-10 opacity-45">
        <SiteImage image={image} sizes="100vw" fill hideBadge />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-deep via-primary-deep/90 to-primary-deep/60" />
      <div className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
        <div data-reveal>
          <p className="eyebrow mb-4 text-white/55">CONTACT</p>
          <h2 id={id ? `${id}-title` : undefined} className="text-heading-sm font-bold md:text-heading">
            <MultiLine text={title} />
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-white/70">{description}</p>
        </div>
        <div data-reveal>
          <ContactChannelList tone="light" quoteHref={quoteHref} />
        </div>
      </div>
    </section>
  );
}
