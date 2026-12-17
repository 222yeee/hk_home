import type { ReactNode } from "react";

interface Props {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
  size?: "display" | "heading";
}

/** 줄바꿈(\n)을 <br>로 변환 — 모바일에서는 자연 줄바꿈 */
export function MultiLine({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <span key={i}>
          {line}
          {i < lines.length - 1 && <br className="max-md:hidden" />}
          {i < lines.length - 1 && <span className="md:hidden"> </span>}
        </span>
      ))}
    </>
  );
}

/** 섹션 머리 — 오렌지 기준선 라벨(한글) + 제목 + 설명 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "left",
  as: Tag = "h2",
  className = "",
  size = "heading",
}: Props) {
  const light = tone === "light";
  return (
    <div className={`${align === "center" ? "mx-auto text-center [&>.eyebrow]:mx-auto" : ""} max-w-2xl ${className}`}>
      {eyebrow && <p className={`eyebrow mb-6 ${light ? "text-sky" : "text-mid"}`}>{eyebrow}</p>}
      <Tag
        className={`text-balance font-bold ${
          size === "display" ? "text-display-sm md:text-display" : "text-heading-sm md:text-heading"
        } ${light ? "text-white" : "text-ink"}`}
      >
        <MultiLine text={title} />
      </Tag>
      {description && (
        <div className={`mt-6 max-w-xl text-base leading-[1.8] md:text-[1.0625rem] ${light ? "text-white/70" : "text-muted"}`}>
          {description}
        </div>
      )}
    </div>
  );
}
