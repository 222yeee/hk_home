import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-surface">
      <div className="container-site py-28 md:py-40">
        <p className="eyebrow text-accent">404</p>
        <h1 className="mt-4 text-heading-sm font-bold md:text-heading">페이지를 찾을 수 없습니다</h1>
        <p className="mt-4 text-muted">주소가 바뀌었거나 삭제된 페이지입니다.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/" variant="primary" arrow>
            홈으로
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            견적문의
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
