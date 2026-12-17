import { ButtonLink } from "@/components/ui/Button";
import { heroVisual } from "@/data/images";
import { brand } from "@/data/company";
import { MultiLine } from "@/components/ui/SectionHeading";
import { HeroVisual } from "./HeroVisual";

/**
 * HOME-02 메인 비주얼 — 화면 전체를 채우는 현장 사진 위의 기업 메시지.
 * 헤더가 투명하게 겹치도록 위로 당겨 배치한다(-mt-[header-h]).
 * 실제 영상 확보 시 src/data/images.ts 의 heroVisual.video 경로만 입력하면 영상이 재생된다.
 */
export function Hero() {
  return (
    <section className="relative isolate -mt-[var(--header-h)] flex h-[88svh] max-h-[820px] min-h-[560px] items-center overflow-hidden bg-primary-ink text-white">
      <HeroVisual slides={heroVisual.slides} video={heroVisual.video} />
      {/* 읽기 층 — 왼쪽 텍스트 영역만 차분하게 어둡게, 위는 헤더 가독성 */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-ink/85 via-primary-ink/45 to-primary-ink/0 max-md:bg-primary-ink/55" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-primary-ink/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-primary-ink/60 to-transparent" />

      <div className="container-site w-full pb-24 pt-[calc(var(--header-h)+2rem)]">
        <div className="max-w-3xl animate-fade-in">
          <p className="eyebrow text-white/85">{brand.hero.eyebrow}</p>
          <h1 className="mt-7 text-[2.5rem] font-bold leading-[1.18] tracking-[-0.04em] md:text-[4rem] md:leading-[1.15]">
            <MultiLine text={brand.hero.title} />
          </h1>
          <p className="mt-7 max-w-xl text-base leading-[1.75] text-white/80 md:text-lg">
            <MultiLine text={brand.hero.lead} />
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="light" size="lg" arrow>
              현장 상담 받기
            </ButtonLink>
            <ButtonLink href="/projects" variant="outline-light" size="lg">
              시공 사례 보기
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
