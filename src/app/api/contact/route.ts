import { sendInquiry } from "@/lib/contact/mailer";
import { validateInquiry, type InquiryResponse } from "@/lib/contact/schema";

/** 견적문의 접수 — 서버 검증 → 스팸 제한 → 메일 발송 */

const MAX_BODY = 10_000;
const MIN_FILL_MS = 3_000;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;

// 단일 인스턴스 기준의 간단한 제한 (서버리스 다중 인스턴스에서는 best-effort)
const hits = new Map<string, number[]>();

function rateLimited(key: string, now: number) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5_000) hits.clear();
  return false;
}

function json(body: InquiryResponse, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  // 교차 출처 요청 차단
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host) {
    let originHost: string | null = null;
    try {
      originHost = new URL(origin).host;
    } catch {
      originHost = null;
    }
    if (originHost !== host) return json({ status: "rejected" }, 403);
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ status: "rejected" }, 415);
  }

  const text = await request.text();
  if (text.length > MAX_BODY) return json({ status: "rejected" }, 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(text);
  } catch {
    return json({ status: "rejected" }, 400);
  }

  // 스팸 방지: honeypot 필드, 최소 작성 시간
  const now = Date.now();
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
  if ((typeof body.website === "string" && body.website !== "") || startedAt <= 0 || now - startedAt < MIN_FILL_MS) {
    return json({ status: "rejected", message: "요청을 처리할 수 없습니다." }, 400);
  }

  const result = validateInquiry(body);
  if (!result.ok) return json({ status: "invalid", errors: result.errors }, 422);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
  if (rateLimited(ip, now)) {
    return json({ status: "rate_limited", message: "잠시 후 다시 시도해 주세요." }, 429);
  }

  const sent = await sendInquiry(result.data);
  switch (sent.status) {
    case "sent":
      return json({ status: "sent" }, 200);
    case "mock":
      return json({ status: "mock" }, 200);
    case "not_configured":
      return json({ status: "not_configured" }, 503);
    default:
      console.error(`[contact] 발송 실패: ${sent.reason}`);
      return json({ status: "error" }, 502);
  }
}
