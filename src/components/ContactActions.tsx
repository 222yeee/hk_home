import Link from "next/link";
import type React from "react";
import { contact } from "@/data/site";
import { isVisible } from "@/lib/site-mode";
import { Icon, type IconName } from "./ui/Icon";
import { VerifyNote } from "./ui/VerifyNote";

interface Channel {
  key: "phone" | "kakao" | "quote";
  icon: IconName;
  label: string;
  value: string;
  href: string | null;
  external?: boolean;
  disabledReason?: string;
  verifiable?: { verified: boolean; note?: string };
}

/** 문의 채널 3종 — 전화 / 카카오톡 / 견적문의 (docs/02 문의 상세 요구사항) */
export function getContactChannels(quoteHref = "/contact"): Channel[] {
  const list: Channel[] = [];
  if (isVisible(contact.phone)) {
    list.push({
      key: "phone",
      icon: "phone",
      label: "전화 상담",
      value: contact.phone.display,
      href: `tel:${contact.phone.tel}`,
      verifiable: contact.phone,
    });
  }
  list.push({
    key: "kakao",
    icon: "chat",
    label: contact.kakao.label,
    value: contact.kakao.url ? "공식 채널 1:1 채팅" : "채널 준비 중",
    href: contact.kakao.url,
    external: true,
    disabledReason: contact.kakao.url ? undefined : "카카오톡 공식 채널 개설 후 연결됩니다",
  });
  list.push({ key: "quote", icon: "document", label: "견적문의", value: "현장 정보 남기기", href: quoteHref });
  return list;
}

function ChannelLink({ c, className, children }: { c: Channel; className: string; children: React.ReactNode }) {
  if (!c.href) {
    return (
      <div className={className} aria-disabled="true">
        {children}
      </div>
    );
  }
  if (c.href.startsWith("/")) {
    return (
      <Link href={c.href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={c.href} className={className} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

/**
 * 문의 채널 — 가는 선으로 나뉜 행 목록. 카드·원형 아이콘 없이 채널명 / 값 / 화살표의 정렬로 구성한다.
 * tone: light(밝은 바탕) / dark(남색 바탕)
 */
export function ContactChannelList({
  tone = "light",
  quoteHref,
  compact = false,
}: {
  tone?: "light" | "dark";
  quoteHref?: string;
  /** 좁은 단(문의 페이지 사이드)용 — 채널명과 값을 위아래로 */
  compact?: boolean;
}) {
  const channels = getContactChannels(quoteHref);
  const dark = tone === "dark";
  const wide = !compact;

  return (
    <ul className={`border-t ${dark ? "border-white/30" : "border-ink"}`}>
      {channels.map((c) => (
        <li key={c.key} className={`border-b ${dark ? "border-line-dark" : "border-line"}`}>
          <ChannelLink
            c={c}
            className={`group relative grid grid-cols-[1.5rem_1fr_auto] items-center gap-x-5 py-6 ${wide ? "md:grid-cols-[1.5rem_9rem_1fr_auto] md:py-7" : ""} ${
              c.href ? "" : "cursor-default"
            }`}
          >
            {c.href && (
              <span
                className="absolute bottom-[-1px] left-0 h-[2px] w-0 bg-current transition-[width] duration-300 group-hover:w-full"
                aria-hidden
              />
            )}
            <Icon name={c.icon} className={`row-start-1 size-5 ${dark ? "text-sky" : "text-mid"} ${c.href ? "" : "opacity-50"}`} />
            <span className={`text-sm font-semibold ${dark ? "text-white/60" : "text-muted"}`}>{c.label}</span>
            <span className={`col-start-2 row-start-2 min-w-0 ${wide ? "md:col-start-3 md:row-start-1" : ""}`}>
              <span
                className={`block text-xl font-bold tracking-[-0.03em] ${wide ? "md:text-2xl" : ""} ${dark ? "text-white" : "text-ink"} ${
                  c.href ? (dark ? "" : "transition-colors duration-200 group-hover:text-primary") : "opacity-50"
                }`}
              >
                {c.value}
              </span>
              {c.verifiable && <VerifyNote item={c.verifiable} tone={dark ? "light" : "dark"} className="mt-1" />}
              {c.disabledReason && (
                <span className={`mt-1 block text-xs ${dark ? "text-white/45" : "text-subtle"}`}>{c.disabledReason}</span>
              )}
            </span>
            {c.href ? (
              <Icon
                name={c.external ? "arrowUpRight" : "arrowRight"}
                className={`col-start-3 row-span-2 row-start-1 size-5 transition-transform duration-200 group-hover:translate-x-1 ${wide ? "md:col-start-4 md:row-span-1" : ""} ${
                  dark ? "text-white" : "text-primary"
                }`}
              />
            ) : (
              <span className={`col-start-3 row-start-1 ${wide ? "md:col-start-4" : ""}`} />
            )}
          </ChannelLink>
        </li>
      ))}
    </ul>
  );
}
