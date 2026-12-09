import { ContactChannelList, getContactChannels } from "@/components/ContactActions";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { company, contact } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "견적문의",
  description: `철거 견적문의 — 전화, 카카오톡, 온라인 견적문의 양식으로 현장 상황을 알려주세요. ${company.name}이 현장에 맞는 철거 방법과 견적을 안내합니다.`,
  path: "/contact",
});

const afterSteps = [
  { title: "문의 확인", description: "남겨주신 내용을 확인하고 담당자가 연락드립니다." },
  { title: "상담·현장 실사", description: "추가 정보를 확인하고 필요하면 현장을 방문합니다." },
  { title: "견적 안내", description: "철거 범위·장비·폐기물·행정 절차 비용을 구분해 안내합니다." },
];

/** PG-009 견적문의 */
export default function ContactPage() {
  const fallback = getContactChannels()
    .filter((c) => c.key !== "quote" && c.href)
    .map((c) => (
      <a key={c.key} href={c.href!} className="mr-4 font-semibold underline underline-offset-4">
        {c.label} {c.value}
      </a>
    ));

  return (
    <>
      {/* CONTACT-01 */}
      <section className="bg-surface">
        <div className="container-site pb-14 pt-16 md:pb-20 md:pt-24">
          <p className="eyebrow mb-5 text-accent">CONTACT</p>
          <h1 className="text-display-sm font-bold md:text-display">견적문의</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            현장 상황에 맞춰 상담해 드립니다. 도면이나 정확한 면적을 몰라도 괜찮습니다. 알고 계신 만큼 알려주시면 필요한 정보를 함께 확인하겠습니다.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-site grid gap-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <aside className="space-y-14 lg:order-1">
            {/* CONTACT-02 문의 채널 */}
            <div>
              <h2 className="text-xl font-bold">바로 상담하기</h2>
              <div className="mt-6">
                <ContactChannelList tone="dark" />
              </div>
              <p className="mt-5 text-sm text-muted">
                이메일{" "}
                <a href={`mailto:${contact.email}`} className="font-semibold text-ink underline underline-offset-4">
                  {contact.email}
                </a>
              </p>
            </div>

            {/* CONTACT-05 상담 이후 절차 */}
            <div>
              <h2 className="text-xl font-bold">문의 이후 진행</h2>
              <ol className="mt-6 space-y-6">
                {afterSteps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-white">{i + 1}</span>
                    <div>
                      <p className="font-semibold">{s.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{s.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          {/* CONTACT-03·04 양식 */}
          <div className="bg-surface px-5 py-8 sm:px-8 md:px-12 md:py-12 lg:order-2">
            <h2 className="text-heading-sm font-bold">온라인 견적문의</h2>
            <p className="mt-3 text-sm text-muted">
              <span className="text-accent">*</span> 표시는 필수 항목입니다. 문의 내용은 회사 이메일로 전달됩니다.
            </p>
            <div className="mt-8">
              <ContactForm
                fallbackContact={fallback.length ? fallback : null}
                privacyNotice={
                  <>
                    <p>· 수집 항목: 이름(또는 회사명), 연락처, 현장 지역, 공사 내용, 희망 일정(선택)</p>
                    <p>· 수집 목적: 견적 상담 및 회신</p>
                    <p>· 보유 기간: 상담 목적 달성 후 지체 없이 파기 (세부 보유 기간은 회사 정책 확정 후 기재)</p>
                    <p>· 동의를 거부할 수 있으며, 거부 시 온라인 견적문의 접수가 제한됩니다. 전화·카카오톡 상담은 가능합니다.</p>
                  </>
                }
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
