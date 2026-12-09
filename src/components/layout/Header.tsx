"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { contact, mainNav } from "@/data/site";
import { isVisible } from "@/lib/site-mode";
import { ButtonLink } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { Logo } from "./Logo";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** HOME-01 / 공통 헤더 — 5개 메뉴 + 문의 CTA */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const showPhone = isVisible(contact.phone);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        본문 바로가기
      </a>
      {/* backdrop-filter는 fixed 자식의 기준 영역을 바꾸므로 상단 바에만 적용 */}
      <div className="border-b border-line/80 bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-6">
        <Logo onClick={close} />

        <nav aria-label="주 메뉴" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative px-4 py-2 text-[0.9375rem] font-medium transition-colors duration-200 hover:text-accent ${
                      active ? "text-ink after:absolute after:inset-x-4 after:-bottom-[1.1rem] after:h-0.5 after:bg-accent" : "text-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          {showPhone && (
            <a href={`tel:${contact.phone.tel}`} className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent">
              <Icon name="phone" className="size-4" />
              {contact.phone.display}
            </a>
          )}
          <ButtonLink href="/contact" variant="primary" arrow>
            견적문의
          </ButtonLink>
        </div>

        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center text-ink lg:hidden"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} className="size-6" />
        </button>
      </div>

      </div>

      {/* 모바일 메뉴 */}
      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-white lg:hidden"
      >
        <nav aria-label="모바일 메뉴" className="container-site animate-fade-in py-6">
          <ul className="border-b border-line">
            {mainNav.map((item) => (
              <li key={item.href} className="border-t border-line">
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="flex items-center justify-between py-5 text-xl font-semibold text-ink aria-[current=page]:text-accent"
                >
                  {item.label}
                  <Icon name="arrowRight" className="size-5 text-subtle" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            {showPhone && (
              <ButtonLink href={`tel:${contact.phone.tel}`} variant="outline" size="lg" icon="phone">
                {contact.phone.display}
              </ButtonLink>
            )}
            <ButtonLink href="/contact" variant="primary" size="lg" arrow onClick={close}>
              견적문의
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
