import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { VerifyNote } from "@/components/ui/VerifyNote";
import { brand, license } from "@/data/company";
import { equipment } from "@/data/equipment";
import { company } from "@/data/site";
import { isVisible, visibleOnly } from "@/lib/site-mode";


export function Answers() {
  const gear = visibleOnly(equipment);
  return (
    <section className="bg-white py-20 text-ink md:py-24" aria-labelledby="home-answers-title">
      <div className="container-site">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-mid">OUR STRENGTHS</p>
            <h2 id="home-answers-title" className="mt-6 text-heading-sm font-bold md:text-heading">
              {company.shortName}의 경쟁력
            </h2>
          </div>
        </div>

        <ol className="mt-12 grid gap-x-12 md:mt-14 md:grid-cols-2">
          {brand.strengths.map((a, i) => (
            <li key={a.title} data-reveal className="border-t-2 border-line py-7 md:py-9">
              <p className="flex items-baseline gap-3 text-[0.9375rem] text-mid">
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
              </p>
              <h3 className="mt-4 text-[1.375rem] font-bold leading-snug tracking-[-0.035em] md:text-[1.75rem]">{a.title}</h3>
              <p className="mt-3 leading-[1.75] text-muted">{a.description}</p>
            </li>
          ))}
        </ol>

        <div className="flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1.5">
            {gear.length > 0 && (
              <p className="text-muted">
                <span className="mr-4 text-sm text-muted">직접 운용 장비</span>
                {gear.map((e) => e.name).join(" · ")}
              </p>
            )}
            {isVisible(license) && (
              <p className="text-sm text-muted">
                {license.title} <VerifyNote item={license} tone="dark" className="ml-2" />
              </p>
            )}
          </div>
          <Link
            href="/equipment"
            className="group inline-flex shrink-0 items-center gap-2 text-[0.9375rem] font-semibold text-primary underline decoration-primary/30 underline-offset-[6px] hover:decoration-primary"
          >
            공법과 장비 보기
            <Icon name="arrowRight" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
