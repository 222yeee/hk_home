"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Icon } from "./Icon";

/**
 * 네이티브 <dialog> 기반 모달 — 포커스 트랩·Esc 닫기 기본 지원.
 * Cache Components의 Activity(화면 숨김) 시 열린 상태가 남지 않도록 cleanup에서 닫는다.
 */
export function Dialog({
  open,
  onClose,
  label,
  children,
  className = "",
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
    return () => {
      if (el.open) el.close();
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`m-auto max-h-[92dvh] w-[min(100%-2rem,var(--dialog-w,960px))] overflow-visible bg-transparent p-0 text-ink backdrop:bg-primary-deep/70 ${className}`}
    >
      {open && (
        <div className="relative max-h-[92dvh] overflow-y-auto bg-white">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 z-10 grid size-10 place-items-center bg-white/90 text-ink hover:bg-surface"
            aria-label="닫기"
          >
            <Icon name="close" />
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
