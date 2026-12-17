/**
 * 견적문의 입력 검증 — 클라이언트·서버 공용 (CONTACT-03)
 * 수집 항목 최소화: 고객 유형, 이름, 연락처, 지역, 공사 내용, 희망 일정(선택), 개인정보 동의
 */

export const inquiryCustomerTypes = [
  { value: "business", label: "건설사·기업" },
  { value: "property", label: "건물주·개인" },
  { value: "industrial", label: "공장·산업시설" },
  { value: "other", label: "기타" },
] as const;

export type InquiryCustomerType = (typeof inquiryCustomerTypes)[number]["value"];

export interface Inquiry {
  /** 미선택 시 "" */
  customerType: InquiryCustomerType | "";
  name: string;
  phone: string;
  region: string;
  message: string;
  schedule: string;
  privacyConsent: boolean;
}

export type InquiryField = keyof Inquiry;
export type InquiryErrors = Partial<Record<InquiryField, string>>;

export const inquiryLimits = { name: 30, phone: 20, region: 60, message: 2000, schedule: 60 } as const;
export const MESSAGE_MIN = 10;

export const emptyInquiry: Inquiry = {
  customerType: "",
  name: "",
  phone: "",
  region: "",
  message: "",
  schedule: "",
  privacyConsent: false,
};

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function isCustomerType(v: unknown): v is InquiryCustomerType {
  return inquiryCustomerTypes.some((t) => t.value === v);
}

/** 국내 전화번호(휴대폰·지역번호·대표번호) — 숫자 9~11자리, 0으로 시작 */
export function isValidPhone(phone: string) {
  const digits = phone.replace(/[\s-]/g, "");
  return /^0\d{8,10}$/.test(digits) && /^[\d\s-]+$/.test(phone);
}

export function normalizeInquiry(raw: unknown): Inquiry {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    customerType: isCustomerType(r.customerType) ? r.customerType : "",
    name: str(r.name),
    phone: str(r.phone),
    region: str(r.region),
    message: str(r.message),
    schedule: str(r.schedule),
    privacyConsent: r.privacyConsent === true,
  };
}

export function validateField(field: InquiryField, d: Inquiry): string | undefined {
  switch (field) {
    case "customerType":
      return isCustomerType(d.customerType) ? undefined : "문의 유형을 선택해 주세요.";
    case "name":
      if (!d.name) return "이름(또는 회사명)을 입력해 주세요.";
      if (d.name.length > inquiryLimits.name) return `${inquiryLimits.name}자 이내로 입력해 주세요.`;
      return;
    case "phone":
      if (!d.phone) return "연락처를 입력해 주세요.";
      if (!isValidPhone(d.phone) || d.phone.length > inquiryLimits.phone) return "연락 가능한 전화번호를 정확히 입력해 주세요. (예: 010-1234-5678)";
      return;
    case "region":
      if (!d.region) return "철거 현장 위치을 입력해 주세요.";
      if (d.region.length > inquiryLimits.region) return `${inquiryLimits.region}자 이내로 입력해 주세요.`;
      return;
    case "message":
      if (d.message.length < MESSAGE_MIN) return `공사 내용을 ${MESSAGE_MIN}자 이상 입력해 주세요.`;
      if (d.message.length > inquiryLimits.message) return `${inquiryLimits.message}자 이내로 입력해 주세요.`;
      return;
    case "schedule":
      if (d.schedule.length > inquiryLimits.schedule) return `${inquiryLimits.schedule}자 이내로 입력해 주세요.`;
      return;
    case "privacyConsent":
      return d.privacyConsent ? undefined : "개인정보 수집·이용에 동의해 주세요.";
  }
}

export const inquiryFieldOrder: InquiryField[] = ["customerType", "name", "phone", "region", "message", "schedule", "privacyConsent"];

export function validateInquiry(raw: unknown): { ok: true; data: Inquiry } | { ok: false; errors: InquiryErrors; data: Inquiry } {
  const data = normalizeInquiry(raw);
  const errors: InquiryErrors = {};
  for (const f of inquiryFieldOrder) {
    const e = validateField(f, data);
    if (e) errors[f] = e;
  }
  return Object.keys(errors).length ? { ok: false, errors, data } : { ok: true, data };
}

/** API 응답 상태 — mock은 실제 전송이 아님 */
export type InquiryResponseStatus = "sent" | "mock" | "invalid" | "rate_limited" | "not_configured" | "error" | "rejected";
export interface InquiryResponse {
  status: InquiryResponseStatus;
  errors?: InquiryErrors;
  message?: string;
}
