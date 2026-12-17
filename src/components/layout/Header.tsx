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

/**
 * HOME-01 / 공통 헤더 — 5개 메뉴 + 문의 CTA (화면 상단 고정)
 * 메인에서는 첫 화면 사진 위에 투명하게 놓였다가, 스크롤하면 흰 바탕으로 바뀐다.
 * 높이는 레이아웃의 --header-h 와 같다 (모바일 4.5rem / 데스크톱 5.5rem).
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelId = useId();
  const showPhone = isVisible(contact.phone);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
  const overlay = pathname === "/" && !scrolled && !open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        본문 바로가기
      </a>
      <div
        className={`border-b transition-[background-color,border-color] duration-300 ${
          overlay ? "border-white/15 bg-transparent" : "border-line bg-white"
        }`}
      >
        <div className="container-site flex h-[var(--header-h)] items-center justify-between gap-6">
          <Logo tone={overlay ? "light" : "dark"} onClick={close} />

          <nav aria-label="주 메뉴" className="hidden h-full lg:block">
            <ul className="flex h-full items-center">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="h-full">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex h-full items-center px-6 text-[1rem] font-semibold tracking-[-0.02em] transition-colors duration-200 ${
                        overlay
                          ? active
                            ? "text-white"
                            : "text-white/80 hover:text-white"
                          : active
                            ? "text-primary"
                            : "text-ink/75 hover:text-primary"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute inset-x-6 bottom-[-1px] h-[2px] bg-accent transition-transform duration-300 ease-out ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                        aria-hidden
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            {showPhone && (
              <a
                href={`tel:${contact.phone.tel}`}
                className={`inline-flex items-center gap-2 text-[0.9375rem] font-semibold tabular-nums transition-colors duration-200 ${
                  overlay ? "text-white/90 hover:text-white" : "text-ink hover:text-primary"
                }`}
              >
                <Icon name="phone" className="size-4" />
                {contact.phone.display}
              </a>
            )}
            <ButtonLink href="/contact" variant={overlay ? "light" : "accent"} arrow className="h-11! px-5!">
              견적문의
            </ButtonLink>
          </div>

          <button
            type="button"
            className={`-mr-2 grid size-11 place-items-center lg:hidden ${overlay ? "text-white" : "text-ink"}`}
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
        className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto bg-white lg:hidden"
      >
        <nav aria-label="모바일 메뉴" className="container-site flex min-h-full animate-fade-in flex-col py-6">
          <ul className="border-b border-line">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="border-t border-line">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between py-5 text-xl font-bold tracking-[-0.03em] ${active ? "text-primary" : "text-ink"}`}
                  >
                    <span className="flex items-center gap-3">
                      {active && <span className="h-[2px] w-4 bg-accent" aria-hidden />}
                      {item.label}
                    </span>
                    <Icon name="arrowRight" className="size-5 text-subtle" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-auto grid gap-3 pt-10">
            {showPhone && (
              <ButtonLink href={`tel:${contact.phone.tel}`} variant="outline" size="lg" icon="phone">
                {contact.phone.display}
              </ButtonLink>
            )}
            <ButtonLink href="/contact" variant="accent" size="lg" arrow onClick={close}>
              견적문의
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
