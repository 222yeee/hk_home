import Link from "next/link";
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

/** 큰 행 형태의 채널 목록 — CTA 밴드, 문의 페이지 */
export function ContactChannelList({ tone = "light", quoteHref }: { tone?: "light" | "dark"; quoteHref?: string }) {
  const channels = getContactChannels(quoteHref);
  const onDark = tone === "light";
  const row = `group flex w-full items-center gap-5 border-t py-5 text-left transition-colors duration-200 ${
    onDark ? "border-line-dark" : "border-line"
  }`;
  return (
    <ul className={`border-b ${onDark ? "border-line-dark" : "border-line"}`}>
      {channels.map((c) => {
        const content = (
          <>
            <span
              className={`grid size-12 shrink-0 place-items-center rounded-full transition-colors duration-200 ${
                onDark
                  ? "bg-white/10 text-white group-hover:bg-white group-hover:text-primary"
                  : "bg-surface text-primary group-hover:bg-primary group-hover:text-white"
              } ${!c.href ? "opacity-50" : ""}`}
            >
              <Icon name={c.icon} />
            </span>
            <span className="min-w-0 flex-1">
              <span className={`block text-sm ${onDark ? "text-white/60" : "text-muted"}`}>{c.label}</span>
              <span className={`block text-lg font-semibold md:text-xl ${onDark ? "text-white" : "text-ink"} ${!c.href ? "opacity-60" : ""}`}>
                {c.value}
              </span>
              {c.verifiable && <VerifyNote item={c.verifiable} tone={onDark ? "light" : "dark"} className="mt-1" />}
              {c.disabledReason && (
                <span className={`mt-1 block text-xs ${onDark ? "text-white/50" : "text-subtle"}`}>{c.disabledReason}</span>
              )}
            </span>
            {c.href && (
              <Icon
                name={c.external ? "arrowUpRight" : "arrowRight"}
                className={`size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${onDark ? "text-white/70" : "text-primary"}`}
              />
            )}
          </>
        );
        return (
          <li key={c.key}>
            {!c.href ? (
              <div className={row} aria-disabled="true">
                {content}
              </div>
            ) : c.href.startsWith("/") ? (
              <Link href={c.href} className={row}>
                {content}
              </Link>
            ) : (
              <a href={c.href} className={row} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {content}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
