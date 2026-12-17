import Link from "next/link";
import { customers } from "@/data/customers";
import { company, contact, mainNav } from "@/data/site";
import { isVisible } from "@/lib/site-mode";
import { Logo } from "./Logo";

/** HOME-09 / 공통 푸터 — 공식 법인 정보 우선 */
export function Footer() {
  const showPhone = isVisible(contact.phone);
  const info: [string, string][] = [
    ["상호", company.name],
    ...(company.ceo ? ([["대표", company.ceo]] as [string, string][]) : []),
    ["사업자등록번호", company.businessNumber],
    ...(company.address ? ([["주소", company.address]] as [string, string][]) : []),
    ["이메일", contact.email],
  ];

  return (
    <footer className="bg-primary-ink text-white/65">
      <div className="container-site grid gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          {showPhone && (
            <a
              href={`tel:${contact.phone.tel}`}
              className="mt-7 block text-[1.75rem] font-bold tracking-[-0.03em] text-white tabular-nums transition-colors duration-200 hover:text-sky"
            >
              {contact.phone.display}
            </a>
          )}
        </div>

        <nav aria-label="푸터 메뉴" className="grid grid-cols-2 gap-8 text-sm lg:col-span-4">
          <div>
            <p className="mb-5 text-xs font-semibold text-white/40">메뉴</p>
            <ul className="space-y-3">
              {mainNav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="transition-colors duration-200 hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-5 text-xs font-semibold text-white/40">철거서비스</p>
            <ul className="space-y-3">
              {customers.map((c) => (
                <li key={c.slug}>
                  <Link href={`/services/${c.slug}`} className="transition-colors duration-200 hover:text-white">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="lg:col-span-4">
          <p className="mb-5 text-xs font-semibold text-white/40">회사 정보</p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
            {info.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-white/40">{k}</dt>
                <dd className="break-all text-white/85">
                  {k === "이메일" ? (
                    <a href={`mailto:${v}`} className="transition-colors duration-200 hover:text-white">
                      {v}
                    </a>
                  ) : (
                    v
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© {company.name}</p>
          <p>사이트의 현장·장비 이미지는 AI 생성 예시를 포함할 수 있습니다.</p>
        </div>
      </div>
    </footer>
  );
}
