import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { VerifyNote } from "@/components/ui/VerifyNote";
import { brand, license } from "@/data/company";
import { equipment } from "@/data/equipment";
import { company } from "@/data/site";
import { isVisible, visibleOnly } from "@/lib/site-mode";

/**
 * HOME 왜 현경건설인가 — 고객이 맡기기 전에 묻는 네 가지 질문에 짧게 답한다.
 * 질문(작게) → 답(크게) → 한 문장. 메인의 유일한 네이비 면.
 */
export function Answers() {
  const gear = visibleOnly(equipment);
  return (
    <section className="bg-primary-ink py-20 text-white md:py-24" aria-labelledby="home-answers-title">
      <div className="container-site">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-sky">왜 {company.shortName}인가</p>
            <h2 id="home-answers-title" className="mt-6 text-heading-sm font-bold md:text-heading">
              맡기기 전, 가장 먼저 묻는 네 가지
            </h2>
          </div>
        </div>

        <ol className="mt-12 grid gap-x-12 md:mt-14 md:grid-cols-2">
          {brand.answers.map((a, i) => (
            <li key={a.question} data-reveal className="border-t border-white/25 py-7 md:py-9">
              <p className="flex items-baseline gap-3 text-[0.9375rem] text-sky">
                <span className="label">Q{i + 1}</span>
                {a.question}
              </p>
              <h3 className="mt-4 text-[1.375rem] font-bold leading-snug tracking-[-0.035em] md:text-[1.75rem]">{a.title}</h3>
              <p className="mt-3 leading-[1.75] text-white/65">{a.description}</p>
            </li>
          ))}
        </ol>

        <div className="flex flex-col gap-4 border-t border-line-dark pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1.5">
            {gear.length > 0 && (
              <p className="text-white/80">
                <span className="mr-4 text-sm text-white/45">직접 운용 장비</span>
                {gear.map((e) => e.name).join(" · ")}
              </p>
            )}
            {isVisible(license) && (
              <p className="text-sm text-white/70">
                {license.title} <VerifyNote item={license} tone="light" className="ml-2" />
              </p>
            )}
          </div>
          <Link
            href="/equipment"
            className="group inline-flex shrink-0 items-center gap-2 text-[0.9375rem] font-semibold text-white underline decoration-white/30 underline-offset-[6px] hover:decoration-white"
          >
            공법과 장비 보기
            <Icon name="arrowRight" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
