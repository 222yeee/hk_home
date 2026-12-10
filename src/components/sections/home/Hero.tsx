import { ButtonLink } from "@/components/ui/Button";
import { heroFacts } from "@/data/company";
import { heroVisual } from "@/data/images";
import { company, contact } from "@/data/site";
import { isVisible } from "@/lib/site-mode";
import { HeroVisual } from "./HeroVisual";

/**
 * HOME-02 메인 비주얼
 * 실제 영상이 없어도 AI 생성 장면 전환 비주얼(HeroVisual)로 완결된 화면을 구성한다.
 * 실제 영상 확보 시 src/data/images.ts 의 heroVisual.video 경로만 입력하면 영상이 재생된다.
 */
export function Hero() {
  const showPhone = isVisible(contact.phone);
  return (
    <section className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-primary-deep text-white md:min-h-[720px] lg:h-[min(92svh,900px)]">
      <HeroVisual slides={heroVisual.slides} video={heroVisual.video} />
      {/* 레이어: 좌측 텍스트 가독성 그라디언트 + 하단 깊이감 + 상단 헤더 경계 완화 */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-deep/90 via-primary-deep/55 to-primary-deep/5 max-md:bg-primary-deep/45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-deep via-primary-deep/20 to-transparent" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-primary-deep/50 to-transparent" />

      <div className="container-site w-full pb-10 pt-28 md:pb-14">
        <div className="max-w-2xl animate-fade-in">
          <p className="mb-6 flex items-center gap-3 text-sm font-medium text-white/75">
            <span className="h-px w-8 bg-accent" aria-hidden />
            종합 철거 전문기업 {company.name}
          </p>
          <h1 className="text-display-sm font-bold md:text-display">
            철거의 시작부터
            <br />
            마무리까지, 책임 있게.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            {company.subBrand}에서 이어온 {company.experience}의 현장 경험과 자체 보유 장비로, 건축물부터 산업시설까지 규모와 난이도가
            다른 철거 현장을 책임 시공합니다. 철거 계획부터 인허가 지원, 폐기물 처리까지 {company.shortName}에 맡기세요.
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
