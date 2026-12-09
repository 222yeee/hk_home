import Link from "next/link";
import { customers } from "@/data/customers";
import { company, contact, mainNav } from "@/data/site";
import { isVisible } from "@/lib/site-mode";
import { Logo } from "./Logo";

/** HOME-09 / 공통 푸터 — 공식 법인 정보 우선, 철거특공대와의 브랜드 연계 안내 */
export function Footer() {
  const showPhone = isVisible(contact.phone);
  const info: [string, string][] = [
    ["상호", company.name],
    ...(company.ceo ? ([["대표", company.ceo]] as [string, string][]) : []),
    ["사업자등록번호", company.businessNumber],
    ...(company.address ? ([["주소", company.address]] as [string, string][]) : []),
    ...(showPhone ? ([["대표전화", contact.phone.display]] as [string, string][]) : []),
    ["이메일", contact.email],
  ];

  return (
    <footer className="bg-primary-deep text-white/70">
      <div className="container-site grid gap-12 py-16 md:py-20 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            {company.name}은 {company.subBrand}의 현장 기술과 경험을 잇는 철거·해체 전문 기업입니다.{" "}
            {company.subBrand}는 현재 별도의 개인사업자로 함께 운영되고 있습니다.
          </p>
        </div>

        <nav aria-label="푸터 메뉴" className="grid grid-cols-2 gap-8 text-sm">
          <div>
            <p className="mb-4 font-semibold text-white">메뉴</p>
            <ul className="space-y-2.5">
              {mainNav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 font-semibold text-white">철거서비스</p>
            <ul className="space-y-2.5">
              {customers.map((c) => (
                <li key={c.slug}>
                  <Link href={`/services/${c.slug}`} className="hover:text-white">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2.5 text-sm">
          {info.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-white/45">{k}</dt>
              <dd className="break-all text-white/80">
                {k === "이메일" ? (
                  <a href={`mailto:${v}`} className="hover:text-white">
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
      <div className="border-t border-line-dark">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {company.name}. All rights reserved.</p>
          <p>사이트의 현장·장비 이미지는 예시를 포함할 수 있습니다.</p>
        </div>
      </div>
    </footer>
  );
}
