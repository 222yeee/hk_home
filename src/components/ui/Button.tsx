import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "accent" | "outline" | "light" | "outline-light" | "text";
type Size = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 font-semibold transition-colors duration-200 ease-out disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-soft",
  accent: "bg-accent text-white hover:bg-accent-strong",
  outline: "border border-primary/25 text-primary hover:border-primary hover:bg-primary hover:text-white",
  light: "bg-white text-primary hover:bg-surface",
  "outline-light": "border border-white/35 text-white hover:border-white hover:bg-white hover:text-primary",
  text: "text-primary underline-offset-4 hover:underline px-0!",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-14 px-7 text-base",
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

function Inner({ icon, arrow, children }: Pick<CommonProps, "icon" | "arrow" | "children">) {
  return (
    <>
      {icon && <Icon name={icon} className="size-[1.125rem]" />}
      <span>{children}</span>
      {arrow && (
        <Icon name="arrowRight" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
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
  if (isInternal) {
    return (
      <Link href={href} className={cls} {...rest}>
        <Inner icon={icon} arrow={arrow}>
          {children}
        </Inner>
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...rest}>
      <Inner icon={icon} arrow={arrow}>
        {children}
      </Inner>
    </a>
  );
}
