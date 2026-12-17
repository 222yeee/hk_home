import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "accent" | "outline" | "light" | "outline-light" | "text";
type Size = "md" | "lg";

/*
 * 버튼 체계 — 직각, 단색 면, 그림자 없음
 * - primary / accent: 현경 블루 면. accent는 화살표에 오렌지 기준색을 더한 핵심 행동(견적문의)용
 * - outline: 가는 테두리의 보조 행동 / light·outline-light: 어두운 면·사진 위
 * - text: 밑줄 링크
 */
const base =
  "group inline-flex items-center justify-center gap-3 font-semibold tracking-[-0.01em] transition-[color,background-color,border-color] duration-200 ease-out disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-deep",
  accent: "bg-primary text-white hover:bg-primary-deep",
  outline: "border border-ink/20 bg-white text-ink hover:border-primary hover:text-primary",
  light: "bg-white text-primary-ink hover:bg-tint",
  "outline-light": "border border-white/40 text-white hover:border-white hover:bg-white hover:text-primary-ink",
  text: "text-primary underline decoration-primary/30 underline-offset-[6px] hover:decoration-primary px-0!",
};

const sizes: Record<Size, string> = {
  md: "h-12 px-6 text-[0.9375rem]",
  lg: "h-14 px-8 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  /** 오른쪽 화살표 아이콘 */
  arrow?: boolean;
  children: ReactNode;
  className?: string;
}

function Inner({
  variant = "primary",
  icon,
  arrow,
  children,
}: Pick<CommonProps, "variant" | "icon" | "arrow" | "children">) {
  return (
    <>
      {icon && <Icon name={icon} className="size-[1.125rem]" />}
      <span>{children}</span>
      {arrow && (
        <Icon
          name="arrowRight"
          className={`size-4 transition-transform duration-200 group-hover:translate-x-1 ${variant === "accent" ? "text-accent" : ""}`}
        />
      )}
    </>
  );
}

/** 내부 링크는 next/link, tel:/외부 링크는 a 태그 */
export function ButtonLink({
  href,
  variant,
  size,
  icon,
  arrow,
  children,
  className,
  ...rest
}: CommonProps & { href: string } & Omit<ComponentProps<"a">, "href" | "children" | "className">) {
  const cls = buttonClass(variant, size, className);
  const isInternal = href.startsWith("/") && !href.startsWith("//");
  const inner = (
    <Inner variant={variant} icon={icon} arrow={arrow}>
      {children}
    </Inner>
  );
  if (isInternal) {
    return (
      <Link href={href} className={cls} {...rest}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...rest}>
      {inner}
    </a>
  );
}
