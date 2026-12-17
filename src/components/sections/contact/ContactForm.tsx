"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import {
  emptyInquiry,
  inquiryCustomerTypes,
  inquiryFieldOrder,
  inquiryLimits,
  isCustomerType,
  normalizeInquiry,
  validateField,
  validateInquiry,
  type Inquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryResponse,
  type InquiryCustomerType,
} from "@/lib/contact/schema";

type Status = "idle" | "submitting" | "sent" | "mock" | "error";

/** ?type=business 등 문의 유형 전달 (PG-004~006 → 견적문의) */
function CustomerTypeFromQuery({ onType }: { onType: (t: InquiryCustomerType) => void }) {
  const type = useSearchParams().get("type");
  useEffect(() => {
    if (isCustomerType(type)) onType(type);
  }, [type, onType]);
  return null;
}

/** CONTACT-03 견적문의 양식 + CONTACT-04 상태 처리 */
/** 양식 단계 — 왼쪽 번호·제목, 오른쪽 입력 (렌더 중 컴포넌트 생성 방지를 위해 모듈 수준) */
function Step({ no, title, children }: { no: string; title: string; children: ReactNode }) {
  return (
    <div className="grid gap-5 border-t border-line pt-7 md:grid-cols-12 md:gap-8">
      <p className="flex items-baseline gap-3 md:col-span-3 md:block">
        <span className="label text-accent-ink">{no}</span>
        <span className="font-bold tracking-[-0.02em] md:mt-2 md:block">{title}</span>
      </p>
      <div className="md:col-span-9">{children}</div>
    </div>
  );
}

export function ContactForm({ privacyNotice, fallbackContact }: { privacyNotice: ReactNode; fallbackContact: ReactNode }) {
  const [values, setValues] = useState<Inquiry>(emptyInquiry);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const submittingRef = useRef(false);
  const startedAtRef = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const fid = (f: string) => `${uid}-${f}`;

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "sent" || status === "mock") resultRef.current?.focus();
  }, [status]);

  const setTypeFromQuery = useCallback((t: InquiryCustomerType) => setValues((v) => ({ ...v, customerType: t })), []);

  const update = <K extends InquiryField>(field: K, value: Inquiry[K]) => {
    const next = { ...values, [field]: value };
    setValues(next);
    // 이미 오류가 표시된 필드는 입력 중 즉시 재검증, 선택형 필드는 바로 검증
    if (errors[field] || field === "customerType" || field === "privacyConsent") {
      setErrors((e) => ({ ...e, [field]: validateField(field, normalizeInquiry(next)) }));
    }
  };

  const blur = (field: InquiryField) => {
    if (!values[field] && !errors[field]) return; // 비어 있는 필드를 지나칠 때는 오류를 띄우지 않음
    setErrors((e) => ({ ...e, [field]: validateField(field, normalizeInquiry(values)) }));
  };

  const focusFirstError = (errs: InquiryErrors) => {
    const first = inquiryFieldOrder.find((f) => errs[f]);
    if (!first) return;
    const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
    el?.focus();
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return; // 중복 제출 방지
    const result = validateInquiry(values);
    if (!result.ok) {
      setErrors(result.errors);
      focusFirstError(result.errors);
      return;
    }
    submittingRef.current = true;
    setStatus("submitting");
    setServerMessage(null);
    const honeypot = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, website: honeypot, startedAt: startedAtRef.current }),
      });
      const data = (await res.json().catch(() => ({ status: "error" }))) as InquiryResponse;
      if (data.status === "sent") return setStatus("sent");
      if (data.status === "mock") return setStatus("mock");
      if (data.status === "invalid" && data.errors) {
        setErrors(data.errors);
        focusFirstError(data.errors);
        setStatus("idle");
        return;
      }
      setServerMessage(
        data.status === "rate_limited"
          ? "짧은 시간에 여러 번 요청되었습니다. 잠시 후 다시 시도해 주세요."
          : data.status === "not_configured"
            ? "현재 온라인 견적문의 접수 설정이 완료되지 않았습니다. 전화 또는 카카오톡으로 문의해 주세요."
            : "전송에 실패했습니다. 잠시 후 다시 시도하거나 전화·카카오톡으로 문의해 주세요.",
      );
      setStatus("error");
    } catch {
      setServerMessage("네트워크 오류로 전송하지 못했습니다. 연결 상태를 확인한 뒤 다시 시도해 주세요.");
      setStatus("error");
    } finally {
      submittingRef.current = false;
    }
  };

  const reset = () => {
    setValues((v) => ({ ...emptyInquiry, customerType: v.customerType }));
    setErrors({});
    setStatus("idle");
    startedAtRef.current = Date.now();
  };

  if (status === "sent" || status === "mock") {
    const mock = status === "mock";
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="animate-fade-in py-6 outline-none">
        <span className={`grid size-14 place-items-center ${mock ? "bg-notice-soft text-notice" : "bg-primary text-white"}`}>
          <Icon name={mock ? "alert" : "check"} className="size-7" />
        </span>
        {mock ? (
          <>
            <h2 className="mt-6 text-2xl font-bold">개발용 테스트 전송입니다</h2>
            <p className="mt-3 leading-relaxed text-muted">
              입력값 검증과 서버 응답은 정상 동작했지만, 메일 발송 서비스가 아직 연동되지 않아 <strong className="text-ink">실제로 전송되지 않았습니다.</strong>
            </p>
            <p className="mt-2 text-sm text-subtle">발송 서비스 연동 후 실제 접수 완료 화면이 표시됩니다.</p>
          </>
        ) : (
          <>
            <h2 className="mt-6 text-2xl font-bold">견적문의가 접수되었습니다</h2>
            <p className="mt-3 leading-relaxed text-muted">담당자가 내용을 확인한 뒤 남겨주신 연락처로 연락드리겠습니다. 급한 상담은 전화로 문의해 주세요.</p>
          </>
        )}
        <button type="button" onClick={reset} className={buttonClass("primary", "md", "mt-8")}>
          새 문의 작성
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";
  /* 밑줄형 필드 — 상자 대신 기준선 하나. 포커스하면 선이 코발트로 두꺼워진다 */
  const inputCls = (f: InquiryField) =>
    `mt-1 block w-full border-0 border-b-2 bg-transparent px-0 py-3 text-[1.0625rem] font-medium text-ink placeholder:font-normal placeholder:text-subtle/80 transition-colors duration-200 focus:border-primary focus:outline-none focus-visible:outline-none ${
      errors[f] ? "border-red-600" : "border-line hover:border-ink/30"
    }`;
  const describedBy = (f: InquiryField, hint?: boolean) =>
    [errors[f] ? `${fid(f)}-error` : null, hint ? `${fid(f)}-hint` : null].filter(Boolean).join(" ") || undefined;
  const errorText = (f: InquiryField) =>
    errors[f] ? (
      <p id={`${fid(f)}-error`} className="mt-2 text-sm text-red-700">
        {errors[f]}
      </p>
    ) : null;

  const labelCls = "label block text-[0.6875rem] text-muted";
  const req = <span className="text-accent-ink"> *</span>;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={submitting} className="space-y-10">
      <Suspense fallback={null}>
        <CustomerTypeFromQuery onType={setTypeFromQuery} />
      </Suspense>

      <Step no="01" title="문의 유형">
        <fieldset>
          <legend className="sr-only">문의 유형 (필수)</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {inquiryCustomerTypes.map((t, i) => (
              <label
                key={t.value}
                data-service={t.value}
                className="group relative flex h-16 cursor-pointer items-end border border-line bg-white px-4 pb-3 text-[0.9375rem] font-semibold transition-colors duration-200 hover:border-primary hover:bg-tint has-checked:border-primary has-checked:bg-primary has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-mid"
              >
                <input
                  type="radio"
                  name="customerType"
                  value={t.value}
                  checked={values.customerType === t.value}
                  onChange={() => update("customerType", t.value)}
                  className="sr-only"
                  data-field={i === 0 ? "customerType" : undefined}
                />
                <span
                  className="absolute left-4 top-3 size-2.5 border border-ink/30 transition-colors duration-200 group-has-checked:border-white group-has-checked:bg-white"
                  aria-hidden
                />
                {t.label}
              </label>
            ))}
          </div>
          {errorText("customerType")}
        </fieldset>
      </Step>

      <Step no="02" title="연락 정보">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <label htmlFor={fid("name")} className={labelCls}>
              성함 또는 업체명{req}
            </label>
            <input
              id={fid("name")}
              data-field="name"
              name="name"
              autoComplete="name"
              maxLength={inquiryLimits.name}
              value={values.name}
              onChange={(e) => update("name", e.target.value)}
              onBlur={() => blur("name")}
              aria-invalid={!!errors.name}
              aria-describedby={describedBy("name")}
              className={inputCls("name")}
            />
            {errorText("name")}
          </div>
          <div>
            <label htmlFor={fid("phone")} className={labelCls}>
              연락처{req}
            </label>
            <input
              id={fid("phone")}
              data-field="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="010-0000-0000"
              maxLength={inquiryLimits.phone}
              value={values.phone}
              onChange={(e) => update("phone", e.target.value)}
              onBlur={() => blur("phone")}
              aria-invalid={!!errors.phone}
              aria-describedby={describedBy("phone")}
              className={inputCls("phone")}
            />
            {errorText("phone")}
          </div>
        </div>
      </Step>

      <Step no="03" title="현장 정보">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <label htmlFor={fid("region")} className={labelCls}>
              철거 현장 위치{req}
            </label>
            <input
              id={fid("region")}
              data-field="region"
              name="region"
              placeholder="예: 인천 남동구"
              maxLength={inquiryLimits.region}
              value={values.region}
              onChange={(e) => update("region", e.target.value)}
              onBlur={() => blur("region")}
              aria-invalid={!!errors.region}
              aria-describedby={describedBy("region")}
              className={inputCls("region")}
            />
            {errorText("region")}
          </div>
          <div>
            <label htmlFor={fid("schedule")} className={labelCls}>
              희망 일정 <span className="normal-case tracking-normal text-subtle">(선택)</span>
            </label>
            <input
              id={fid("schedule")}
              data-field="schedule"
              name="schedule"
              placeholder="예: 다음 달 중순 착공 희망"
              maxLength={inquiryLimits.schedule}
              value={values.schedule}
              onChange={(e) => update("schedule", e.target.value)}
              onBlur={() => blur("schedule")}
              aria-invalid={!!errors.schedule}
              aria-describedby={describedBy("schedule")}
              className={inputCls("schedule")}
            />
            {errorText("schedule")}
          </div>
        </div>
      </Step>

      <Step no="04" title="공사 내용">
        <label htmlFor={fid("message")} className={labelCls}>
          공사 내용{req}
        </label>
        <textarea
          id={fid("message")}
          data-field="message"
          name="message"
          rows={6}
          maxLength={inquiryLimits.message}
          placeholder="예: 인천 남동구 2층 주택 전체 철거를 계획하고 있습니다."
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          onBlur={() => blur("message")}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message", true)}
          className={`${inputCls("message")} mt-3 resize-y bg-surface px-4 leading-relaxed`}
        />
        <div className="mt-2 flex justify-between gap-4 text-xs text-subtle">
          <p id={`${fid("message")}-hint`}>사진이나 도면이 있다면 상담 시 담당자에게 전달해 주세요.</p>
          <p className="tabular-nums">
            {values.message.length}/{inquiryLimits.message}
          </p>
        </div>
        {errorText("message")}
      </Step>

      {/* honeypot — 사람에게는 보이지 않음 */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          웹사이트
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <Step no="05" title="동의 및 전송">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            data-field="privacyConsent"
            checked={values.privacyConsent}
            onChange={(e) => update("privacyConsent", e.target.checked)}
            aria-invalid={!!errors.privacyConsent}
            aria-describedby={describedBy("privacyConsent")}
            className="mt-0.5 size-5 shrink-0 accent-primary"
          />
          <span className="text-[0.9375rem] font-medium">
            개인정보 수집·이용에 동의합니다.{req}
          </span>
        </label>
        {errorText("privacyConsent")}
        <details className="mt-3 pl-8 text-sm text-muted">
          <summary className="cursor-pointer font-medium text-primary underline underline-offset-4">수집·이용 내용 보기</summary>
          <div className="mt-3 space-y-1.5 leading-relaxed">{privacyNotice}</div>
        </details>

        {status === "error" && serverMessage && (
          <div role="alert" className="mt-6 flex gap-3 border-l-2 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800">
            <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
            <div>
              <p>{serverMessage}</p>
              <div className="mt-2">{fallbackContact}</div>
            </div>
          </div>
        )}

        <button type="submit" disabled={submitting} className={buttonClass("accent", "lg", "mt-8 w-full sm:w-auto sm:min-w-64")}>
          {submitting ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden />
              전송 중…
            </>
          ) : (
            <>
              견적문의 보내기
              <Icon name="arrowRight" className="size-4" />
            </>
          )}
        </button>
      </Step>
    </form>
  );
}
