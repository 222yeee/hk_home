import { VerifyNote } from "@/components/ui/VerifyNote";
import { serviceArea } from "@/data/company";
import { isVisible } from "@/lib/site-mode";

/**
 * HOME-07 / EQ-04 전국 시공 안내 — CHG-003(검토). 실제 가능 범위 확인 전에는 지도 없이 안내 문구만.
 * 공개 모드에서는 verified=true일 때만 표시.
 */
export function ServiceArea({ className = "" }: { className?: string }) {
  if (!isVisible(serviceArea)) return null;
  return (
    <section className={`border-y border-line py-14 md:py-16 ${className}`}>
      <div className="container-site grid gap-4 md:grid-cols-[auto_1fr] md:items-center md:gap-x-16 md:gap-y-3">
        <p className="eyebrow text-accent">SERVICE AREA</p>
        <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-8">
          <h2 className="text-xl font-bold md:text-2xl">{serviceArea.title}</h2>
          <p className="text-muted">{serviceArea.description}</p>
        </div>
        <VerifyNote item={serviceArea} className="md:col-start-2" />
      </div>
    </section>
  );
}
