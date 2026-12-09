import { ButtonLink } from "@/components/ui/Button";
import { SiteImage } from "@/components/ui/SiteImage";
import { heroFacts } from "@/data/company";
import { heroVideo } from "@/data/images";
import { company, contact } from "@/data/site";
import { isVisible } from "@/lib/site-mode";

/** HOME-02 메인 비주얼 — 영상 확보 전에는 포스터 이미지, 자동재생 실패 시에도 poster 표시 */
export function Hero() {
  const showPhone = isVisible(contact.phone);
  return (
    <section className="relative isolate flex min-h-[600px] items-end overflow-hidden bg-primary-deep text-white md:min-h-[680px] lg:h-[min(88svh,860px)]">
      <div className="absolute inset-0 -z-20">
        {heroVideo.src ? (
          <video
            className="h-full w-full object-cover"
            src={heroVideo.src}
            poster={heroVideo.poster.src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        ) : (
          <SiteImage
            image={heroVideo.poster}
            sizes="100vw"
            priority
            fill
            imgClassName="animate-hero-zoom"
            badgePosition="top-right"
          />
        )}
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-deep/95 via-primary-deep/70 to-primary-deep/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-deep/90 via-transparent to-transparent" />

      <div className="container-site w-full pb-10 pt-28 md:pb-14">
        <div className="max-w-2xl animate-fade-in">
          <p className="mb-6 flex items-center gap-3 text-sm font-medium text-white/75">
            <span className="h-px w-8 bg-accent" aria-hidden />
            철거·해체 전문 {company.name}
          </p>
          <h1 className="text-display-sm font-bold md:text-display">
            철거의 시작부터
            <br />
            마무리까지, 책임 있게.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            {company.subBrand}에서 이어온 {company.experience}의 현장 경험으로, 현장에 맞는 철거 계획부터 인허가 지원,
            폐기물 처리까지 {company.shortName}이 책임집니다.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="accent" size="lg" arrow>
              견적문의
            </ButtonLink>
            {showPhone ? (
              <ButtonLink href={`tel:${contact.phone.tel}`} variant="outline-light" size="lg" icon="phone">
                전화 상담
              </ButtonLink>
            ) : (
              <ButtonLink href="/services" variant="outline-light" size="lg">
                철거서비스 보기
              </ButtonLink>
            )}
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-1 border-t border-white/20 sm:grid-cols-3 md:mt-20">
          {heroFacts.map((f, i) => (
            <div
              key={f.title}
              className={`flex items-baseline gap-3 py-4 sm:block sm:py-6 ${i > 0 ? "border-t border-white/10 sm:border-l sm:border-t-0 sm:pl-6 md:pl-8" : ""}`}
            >
              <dt className="text-lg font-bold md:text-2xl">{f.title}</dt>
              <dd className="text-sm text-white/65 sm:mt-1.5">{f.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
