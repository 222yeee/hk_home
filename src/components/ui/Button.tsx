import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "accent" | "outline" | "light" | "outline-light" | "text";
type Size = "md" | "lg";

/*
 * 버튼 체계 — 직각, 단색 면, 그림자 없음
 * - primary / accent: 밝은 배경의 주요 행동, light: 사진 위의 주요 행동
 * - outline: 가는 테두리의 보조 행동 / light·outline-light: 어두운 면·사진 위
 * - text: 밑줄 링크
 */
const base =
  "group inline-flex items-center justify-center gap-3 font-semibold tracking-[-0.01em] transition-[color,background-color,border-color] duration-200 ease-out disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap";

const action = "border border-primary/40 bg-white text-primary hover:border-primary hover:bg-tint active:bg-primary/15";

const variants: Record<Variant, string> = {
  primary: action,
  accent: action,
  outline: "border border-ink/20 bg-white text-ink hover:border-primary hover:bg-tint hover:text-primary",
  light: "border border-white bg-white text-primary-ink hover:bg-white/85 active:bg-white/75",
  "outline-light": "border border-white/40 bg-transparent text-white hover:border-white hover:bg-white/15 hover:text-white",
  text: "text-primary underline decoration-primary/30 underline-offset-[6px] hover:decoration-primary hover:text-primary-deep px-0!",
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
  icon,
  arrow,
  children,
}: Pick<CommonProps, "icon" | "arrow" | "children">) {
  return (
    <>
      {icon && <Icon name={icon} className="size-[1.125rem]" />}
      <span>{children}</span>
      {arrow && (
        <Icon
          name="arrowRight"
          className="size-4 transition-transform duration-200 group-hover:translate-x-1"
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
    <Inner icon={icon} arrow={arrow}>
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
