/**
 * 견적문의 메일 발송 — 서버 전용 (Route Handler에서만 import)
 *
 * 발송 서비스는 미확정(docs/07). provider는 환경변수로 선택한다.
 * - CONTACT_MAIL_PROVIDER=resend : Resend HTTP API (구현 후보, 계정·발신 도메인 확정 후 사용)
 * - 미설정 : 개발 환경은 mock(실제 전송 없음), 운영 환경은 not_configured(실패 응답)
 * 비밀키는 서버 환경변수로만 관리하며 클라이언트에 노출하지 않는다.
 */
import { contact } from "@/data/site";
import { inquiryCustomerTypes, type Inquiry } from "./schema";

export type SendResult = { status: "sent" } | { status: "mock" } | { status: "not_configured" } | { status: "error"; reason: string };

export function formatInquiryText(d: Inquiry, receivedAt: Date) {
  const type = inquiryCustomerTypes.find((t) => t.value === d.customerType)?.label ?? d.customerType;
  return [
    "[홈페이지 견적문의]",
    "",
    `고객 유형: ${type}`,
    `이름/회사명: ${d.name}`,
    `연락처: ${d.phone}`,
    `현장 지역: ${d.region}`,
    `희망 일정: ${d.schedule || "-"}`,
    "",
    "공사 내용:",
    d.message,
    "",
    `개인정보 수집·이용 동의: ${d.privacyConsent ? "동의" : "미동의"}`,
    `접수 시각: ${receivedAt.toLocaleString("ko-KR", { timeZone: "Asia/Seoul" })}`,
  ].join("\n");
}

async function sendWithResend(d: Inquiry, receivedAt: Date): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_MAIL_FROM;
  const to = process.env.CONTACT_MAIL_TO || contact.email;
  if (!apiKey || !from) return { status: "not_configured" };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `[견적문의] ${d.name} · ${d.region}`,
        text: formatInquiryText(d, receivedAt),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return { status: "error", reason: `resend ${res.status}` };
    return { status: "sent" };
  } catch (e) {
    return { status: "error", reason: e instanceof Error ? e.name : "unknown" };
  }
}

export async function sendInquiry(d: Inquiry): Promise<SendResult> {
  const receivedAt = new Date();
  const provider = process.env.CONTACT_MAIL_PROVIDER;
  if (provider === "resend") return sendWithResend(d, receivedAt);

  // 미연동: 개발 환경 또는 명시적 mock 설정일 때만 mock (실제 전송 아님)
  if (process.env.NODE_ENV !== "production" || process.env.CONTACT_MAIL_MOCK === "true") {
    // 개인정보 보호: 로그에는 내용 없이 길이만 남긴다
    console.info(`[contact:mock] 실제 전송 없음 — type=${d.customerType}, messageLength=${d.message.length}`);
    return { status: "mock" };
  }
  return { status: "not_configured" };
}
