import type { Faq } from "@/types/content";
import { Icon } from "./ui/Icon";

/** FAQ — 네이티브 details/summary (JS 없이 키보드 접근 가능) */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="border-b border-line">
      {items.map((f) => (
        <details key={f.question} className="group border-t border-line">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left text-[1.0625rem] font-semibold md:text-lg [&::-webkit-details-marker]:hidden">
            <span>
              <span className="mr-3 text-accent">Q.</span>
              {f.question}
            </span>
            <Icon name="plus" className="mt-0.5 size-5 shrink-0 text-subtle transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="-mt-1 pb-7 pl-8 pr-10 leading-relaxed text-muted">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
