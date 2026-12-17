import { ContactChannelList, getContactChannels } from "@/components/ContactActions";
import { PageHero } from "@/components/PageHero";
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
  { title: "담당자 상담 및 현장 조사", description: "추가 정보를 확인하고 필요하면 현장을 방문합니다." },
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
      <PageHero
        eyebrow="문의"
        title="철거 견적 및 상담 문의"
        lead="일반 건축물부터 고난도 구조물 해체까지, 현장에 맞는 시공 방법과 견적을 안내해 드립니다."
      />

      <section className="pb-20 md:pb-28">
        <div className="container-site">
        <div className="grid gap-16 border-t border-ink pt-14 md:pt-20 lg:grid-cols-12 lg:gap-16">
          {/* CONTACT-03·04 양식 */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-heading-sm font-bold">온라인 견적문의</h2>
              <p className="text-sm text-muted">
                <span className="text-accent-ink">*</span> 필수 항목 · 도면이나 정확한 면적이 없어도 상담하실 수 있습니다.
              </p>
            </div>
            <div className="mt-10">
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

          <aside className="space-y-12 max-lg:order-first lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:col-span-4 lg:self-start">
            {/* CONTACT-02 문의 채널 */}
            <div>
              <h2 className="text-sm font-semibold text-muted">바로 상담하기</h2>
              <div className="mt-4">
                <ContactChannelList compact />
              </div>
              <p className="mt-4 text-sm text-muted">
                이메일{" "}
                <a href={`mailto:${contact.email}`} className="font-semibold text-ink underline underline-offset-4 hover:text-primary">
                  {contact.email}
                </a>
              </p>
            </div>

            {/* CONTACT-05 상담 이후 절차 */}
            <div className="bg-primary-ink p-7 text-white md:p-8">
              <h2 className="text-sm font-semibold text-sky">문의 이후 진행</h2>
              <ol className="mt-6">
                {afterSteps.map((st, i) => (
                  <li key={st.title} className="grid grid-cols-[2.25rem_1fr] border-t border-line-dark py-4">
                    <span className="label pt-1 text-sky">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="font-bold">{st.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-white/60">{st.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
        </div>
      </section>
    </>
  );
}
